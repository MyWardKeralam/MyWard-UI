package com.myward.auth.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record AuthResponse(
        boolean ok,
        UserDto user,
        String token,
        String errorCode,
        String message
) {
    public static AuthResponse success(UserDto user, String token) {
        return new AuthResponse(true, user, token, null, null);
    }

    public static AuthResponse failure(String errorCode, String message) {
        return new AuthResponse(false, null, null, errorCode, message);
    }
}
