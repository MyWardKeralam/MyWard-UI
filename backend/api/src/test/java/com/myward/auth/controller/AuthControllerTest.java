package com.myward.auth.controller;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.notNullValue;
import static org.hamcrest.Matchers.startsWith;

import io.quarkus.test.junit.QuarkusTest;
import io.restassured.http.ContentType;
import org.junit.jupiter.api.Test;

@QuarkusTest
class AuthControllerTest {

        @Test
        void voterLookupReturnsMatchedAndNotFound() {
                given()
                                .when()
                                .get("/api/v1/voters/krl1045822")
                                .then()
                                .statusCode(200)
                                .body("found", equalTo(true))
                                .body("record.voterId", equalTo("KRL1045822"))
                                .body("record.name", equalTo("Meera Nair"))
                                .body("record.wardNumber", equalTo(7));

                given()
                                .when()
                                .get("/api/v1/voters/UNKNOWN999")
                                .then()
                                .statusCode(200)
                                .body("found", equalTo(false));
        }

        @Test
        void residentRegisterLoginAndMeFlow() {
                // 1. Register Meera Nair (Path A)
                String token = given()
                                .contentType(ContentType.JSON)
                                .body("""
                                                {
                                                  "name": "Meera Nair",
                                                  "voterId": "KRL1045822",
                                                  "password": "Password@1"
                                                }
                                                """)
                                .when()
                                .post("/api/v1/auth/register")
                                .then()
                                .statusCode(201)
                                .body("ok", equalTo(true))
                                .body("user.username", equalTo("meera.nair_w07"))
                                .body("user.wardNumber", equalTo(7))
                                .body("user.role", equalTo("resident"))
                                .body("token", notNullValue())
                                .extract()
                                .path("token");

                // 2. Verify /me with issued JWT
                given()
                                .header("Authorization", "Bearer " + token)
                                .when()
                                .get("/api/v1/auth/me")
                                .then()
                                .statusCode(200)
                                .body("username", equalTo("meera.nair_w07"))
                                .body("voterId", equalTo("KRL1045822"));

                // 3. Duplicate Voter ID rejected
                given()
                                .contentType(ContentType.JSON)
                                .body("""
                                                {
                                                  "name": "Meera Nair",
                                                  "voterId": "KRL1045822",
                                                  "password": "Password@1"
                                                }
                                                """)
                                .when()
                                .post("/api/v1/auth/register")
                                .then()
                                .statusCode(409)
                                .body("ok", equalTo(false));
        }

        @Test
        void seededResidentLoginAndInvalidCredentials() {
                given()
                                .contentType(ContentType.JSON)
                                .body("""
                                                {
                                                  "username": "arun.kumar_w04",
                                                  "password": "Password@1"
                                                }
                                                """)
                                .when()
                                .post("/api/v1/auth/login")
                                .then()
                                .statusCode(200)
                                .body("ok", equalTo(true))
                                .body("user.voterId", equalTo("KRL1045821"))
                                .body("token", notNullValue());

                given()
                                .contentType(ContentType.JSON)
                                .body("""
                                                {
                                                  "username": "arun.kumar_w04",
                                                  "password": "WrongPassword@1"
                                                }
                                                """)
                                .when()
                                .post("/api/v1/auth/login")
                                .then()
                                .statusCode(401)
                                .body("ok", equalTo(false))
                                .body("errorCode", equalTo("INVALID_CREDENTIALS"));
        }

        @Test
        void authorityVerificationAndNoVoterIdFlow() {
                // 1. Authority login / verification
                String authorityToken = given()
                                .contentType(ContentType.JSON)
                                .body("""
                                                {
                                                  "name": "sunitha r",
                                                  "phoneNumber": "9605800684",
                                                  "wardReservationCode": "G09076001"
                                                }
                                                """)
                                .when()
                                .post("/api/v1/auth/authority/verify")
                                .then()
                                .statusCode(200)
                                .body("found", equalTo(true))
                                .body("record.name", equalTo("SUNITHA. R"))
                                .body("record.wardNumber", equalTo(1))
                                .body("record.role", equalTo("authority"))
                                .body("token", notNullValue())
                                .extract()
                                .path("token");

        // 2. Submit Path B (no Voter ID) request
        String requestId = given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "name": "Lakshmi Menon",
                          "aadhaar": "1234 5678 9012",
                          "phone": "9876543210",
                          "address": "Rose Villa, Ward 1",
                          "wardNumber": 1,
                          "photoAttached": true
                        }
                        """)
                .when()
                .post("/api/v1/auth/register/no-voter-id")
                .then()
                .statusCode(201)
                .body("requestId", startsWith("REQ-W01-"))
                .body("aadhaarLast4", equalTo("9012"))
                .body("authorityStatus", equalTo("PENDING"))
                .extract()
                .path("requestId");

        // 3. Authority approves
        given()
                .header("Authorization", "Bearer " + authorityToken)
                .contentType(ContentType.JSON)
                .body("{\"decision\": \"APPROVED\"}")
                .when()
                .post("/api/v1/verification-requests/" + requestId + "/decision")
                .then()
                .statusCode(200)
                .body("authorityStatus", equalTo("APPROVED"));
    }

    @Test
    void authorityRegisterLoginAndNotFoundFlow() {
        // 1. Unregistered authority login returns 404 USER_NOT_FOUND
        given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "username": "sunitha.r_w01",
                          "password": "Password@1"
                        }
                        """)
                .when()
                .post("/api/v1/auth/authority/login")
                .then()
                .statusCode(404)
                .body("ok", equalTo(false))
                .body("errorCode", equalTo("USER_NOT_FOUND"));

        // 2. Register authority (Sunitha. R)
        String token = given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "name": "SUNITHA. R",
                          "phoneNumber": "9605800684",
                          "wardReservationCode": "G09076001",
                          "username": "sunitha.r_w01",
                          "password": "Password@1"
                        }
                        """)
                .when()
                .post("/api/v1/auth/authority/register")
                .then()
                .statusCode(201)
                .body("ok", equalTo(true))
                .body("user.username", equalTo("sunitha.r_w01"))
                .body("user.role", equalTo("authority"))
                .body("user.wardNumber", equalTo(1))
                .body("token", notNullValue())
                .extract()
                .path("token");

        // 3. Verify /me with authority JWT
        given()
                .header("Authorization", "Bearer " + token)
                .when()
                .get("/api/v1/auth/me")
                .then()
                .statusCode(200)
                .body("username", equalTo("sunitha.r_w01"))
                .body("role", equalTo("authority"));

        // 4. Login with registered authority credentials
        given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "username": "sunitha.r_w01",
                          "password": "Password@1"
                        }
                        """)
                .when()
                .post("/api/v1/auth/authority/login")
                .then()
                .statusCode(200)
                .body("ok", equalTo(true))
                .body("user.username", equalTo("sunitha.r_w01"))
                .body("user.role", equalTo("authority"));

        // 5. Seeded authority login & invalid password
        given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "username": "rajesh.k_w04",
                          "password": "Password@1"
                        }
                        """)
                .when()
                .post("/api/v1/auth/authority/login")
                .then()
                .statusCode(200)
                .body("ok", equalTo(true))
                .body("user.username", equalTo("rajesh.k_w04"));

        given()
                .contentType(ContentType.JSON)
                .body("""
                        {
                          "username": "rajesh.k_w04",
                          "password": "WrongPassword@1"
                        }
                        """)
                .when()
                .post("/api/v1/auth/authority/login")
                .then()
                .statusCode(401)
                .body("ok", equalTo(false))
                .body("errorCode", equalTo("INVALID_CREDENTIALS"));
    }
}
