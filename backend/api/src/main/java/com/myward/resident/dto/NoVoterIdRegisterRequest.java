package com.myward.resident.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record NoVoterIdRegisterRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Aadhaar is required") String aadhaar,
        @NotBlank(message = "Phone number is required") String phone,
        @NotBlank(message = "Address is required") String address,
        @NotNull(message = "Ward number is required") @Positive(message = "Ward number must be positive") Integer wardNumber,
        boolean photoAttached,
        String photoUrl,
        @NotBlank(message = "Neighbour contact is required") String neighbourContact
) {
}
