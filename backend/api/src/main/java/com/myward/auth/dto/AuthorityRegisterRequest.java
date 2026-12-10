package com.myward.auth.dto;

import jakarta.validation.constraints.NotBlank;

public record AuthorityRegisterRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Phone number is required") String phoneNumber,
        @NotBlank(message = "Ward reservation / code is required") String wardReservationCode,
        String username,
        @NotBlank(message = "Password is required") String password
) {
}
