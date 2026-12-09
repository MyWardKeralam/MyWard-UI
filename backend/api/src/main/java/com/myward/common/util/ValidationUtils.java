package com.myward.common.util;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Shared validation and normalization helpers matching the frontend contract
 * in {@code frontend/resident-mobile/src/utils/validation.js}.
 */
public final class ValidationUtils {

    private static final Pattern VOTER_ID_PATTERN = Pattern.compile("^[A-Z0-9]{6,15}$");
    private static final Pattern UPPER_PATTERN = Pattern.compile("[A-Z]");
    private static final Pattern LOWER_PATTERN = Pattern.compile("[a-z]");
    private static final Pattern SPECIAL_PATTERN = Pattern.compile("[^A-Za-z0-9\\s]");
    private static final Pattern AADHAAR_PATTERN = Pattern.compile("^\\d{12}$");
    private static final Pattern PHONE_PATTERN = Pattern.compile("^\\d{10}$");

    private ValidationUtils() {
    }

    public static String normalizeVoterId(String voterId) {
        if (voterId == null) {
            return "";
        }
        return voterId.trim().toUpperCase(Locale.ROOT).replaceAll("\\s+", "");
    }

    public static boolean isValidVoterIdFormat(String voterId) {
        return VOTER_ID_PATTERN.matcher(normalizeVoterId(voterId)).matches();
    }

    /**
     * Generates a standardized resident username from full name and ward number.
     * Example: ("Arun Kumar", 4) -> "arun.kumar_w04"
     */
    public static String generateUsername(String name, Integer wardNumber) {
        if (name == null || wardNumber == null || wardNumber <= 0) {
            return "";
        }
        String sanitizedName = name.trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9\\s]", "")
                .replaceAll("\\s+", ".");
        if (sanitizedName.isEmpty()) {
            return "";
        }
        String paddedWard = String.format("%02d", wardNumber);
        return sanitizedName + "_w" + paddedWard;
    }

    /**
     * Validates password against MyWard security policy:
     * - At least 8 characters
     * - At least 1 uppercase letter
     * - At least 1 lowercase letter
     * - At least 1 special character
     */
    public static boolean isValidPassword(String password) {
        if (password == null || password.length() < 8) {
            return false;
        }
        return UPPER_PATTERN.matcher(password).find()
                && LOWER_PATTERN.matcher(password).find()
                && SPECIAL_PATTERN.matcher(password).find();
    }

    public static String normalizeDigits(String value) {
        if (value == null) {
            return "";
        }
        return value.replaceAll("\\D", "");
    }

    public static boolean isValidAadhaar(String aadhaar) {
        if (aadhaar == null) {
            return false;
        }
        String digits = aadhaar.replaceAll("\\s+", "");
        return AADHAAR_PATTERN.matcher(digits).matches();
    }

    public static String normalizePhone(String phone) {
        String digits = normalizeDigits(phone);
        if (digits.length() > 10) {
            return digits.substring(digits.length() - 10);
        }
        return digits;
    }

    public static boolean isValidPhoneNumber(String phone) {
        return PHONE_PATTERN.matcher(normalizeDigits(phone)).matches();
    }

    public static String normalizeNameForMatch(String value) {
        if (value == null) {
            return "";
        }
        return value.trim().toUpperCase(Locale.ROOT).replaceAll("[^A-Z0-9]", "");
    }

    public static String sha256Hex(String input) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 not available", e);
        }
    }
}
