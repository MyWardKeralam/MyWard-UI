package com.myward.auth.controller;

import com.myward.auth.dto.AuthorityRegisterRequest;
import com.myward.auth.dto.AuthorityVerifyRequest;
import com.myward.auth.dto.AuthorityVerifyResponse;
import com.myward.auth.dto.AuthResponse;
import com.myward.auth.dto.LoginRequest;
import com.myward.auth.dto.RegisterRequest;
import com.myward.auth.dto.UserDto;
import com.myward.auth.service.AuthService;
import com.myward.resident.dto.NoVoterIdRegisterRequest;
import com.myward.resident.dto.VerificationRequestDto;
import com.myward.resident.service.VerificationRequestService;
import io.quarkus.security.Authenticated;
import jakarta.annotation.security.PermitAll;
import jakarta.inject.Inject;
import jakarta.validation.Valid;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.eclipse.microprofile.jwt.JsonWebToken;

@Path("/api/v1/auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthController {

    @Inject
    AuthService authService;

    @Inject
    VerificationRequestService verificationRequestService;

    @Inject
    JsonWebToken jwt;

    @POST
    @Path("/register")
    @PermitAll
    public Response register(@Valid RegisterRequest request) {
        AuthResponse response = authService.registerResident(request);
        return Response.status(Response.Status.CREATED).entity(response).build();
    }

    @POST
    @Path("/login")
    @PermitAll
    public Response login(@Valid LoginRequest request) {
        AuthResponse response = authService.loginResident(request);
        return Response.ok(response).build();
    }

    @POST
    @Path("/authority/verify")
    @PermitAll
    public Response verifyAuthority(@Valid AuthorityVerifyRequest request) {
        AuthorityVerifyResponse response = authService.verifyAuthority(request);
        return Response.ok(response).build();
    }

    @POST
    @Path("/authority/register")
    @PermitAll
    public Response registerAuthority(@Valid AuthorityRegisterRequest request) {
        AuthResponse response = authService.registerAuthority(request);
        return Response.status(Response.Status.CREATED).entity(response).build();
    }

    @POST
    @Path("/authority/login")
    @PermitAll
    public Response loginAuthority(@Valid LoginRequest request) {
        AuthResponse response = authService.loginAuthority(request);
        return Response.ok(response).build();
    }

    @POST
    @Path("/register/no-voter-id")
    @PermitAll
    public Response registerWithoutVoterId(@Valid NoVoterIdRegisterRequest request) {
        VerificationRequestDto created = verificationRequestService.submitNoVoterIdRequest(request);
        return Response.status(Response.Status.CREATED).entity(created).build();
    }

    @GET
    @Path("/me")
    @Authenticated
    public Response me() {
        UserDto user = authService.getUserByUsername(jwt.getName());
        return Response.ok(user).build();
    }
}
