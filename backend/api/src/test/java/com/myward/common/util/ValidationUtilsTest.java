package com.myward.common.util;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class ValidationUtilsTest {

    @Test
    void generateUsernameMatchesFrontendContract() {
        assertEquals("arun.kumar_w04", ValidationUtils.generateUsername("Arun Kumar", 4));
        assertEquals("meera.nair_w07", ValidationUtils.generateUsername("Meera Nair", 7));
        assertEquals("fathima.beevi_w12", ValidationUtils.generateUsername("Fathima Beevi", 12));
        assertEquals("", ValidationUtils.generateUsername("", 4));
        assertEquals("", ValidationUtils.generateUsername("Arun", null));
    }

    @Test
    void validatePasswordEnforcesPolicy() {
        assertTrue(ValidationUtils.isValidPassword("Password@1"));
        assertFalse(ValidationUtils.isValidPassword("Pass@1"));
        assertFalse(ValidationUtils.isValidPassword("password@1"));
        assertFalse(ValidationUtils.isValidPassword("PASSWORD@1"));
        assertFalse(ValidationUtils.isValidPassword("Password12"));
    }

    @Test
    void normalizeAndValidateVoterId() {
        assertEquals("KRL1045821", ValidationUtils.normalizeVoterId("  krl 1045821 "));
        assertTrue(ValidationUtils.isValidVoterIdFormat("krl1045821"));
        assertFalse(ValidationUtils.isValidVoterIdFormat("123"));
    }

    @Test
    void validateAadhaarAndPhone() {
        assertTrue(ValidationUtils.isValidAadhaar("1234 5678 9012"));
        assertFalse(ValidationUtils.isValidAadhaar("12345"));
        assertTrue(ValidationUtils.isValidPhoneNumber("9605800684"));
        assertFalse(ValidationUtils.isValidPhoneNumber("96058"));
    }
}
