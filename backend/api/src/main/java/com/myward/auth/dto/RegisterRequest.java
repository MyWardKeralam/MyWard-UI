package com.myward.auth.dto;

import jakarta.validation.constraints.NotBlank;

public record RegisterRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Voter ID is required") String voterId,
        Integer wardNumber,
        String wardName,
        String houseName,
        String gender,
        Integer age,
        String username,
        @NotBlank(message = "Password is required") String password
) {
}
