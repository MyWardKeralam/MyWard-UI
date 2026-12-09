package com.myward.resident.dto;

import jakarta.validation.constraints.NotBlank;

public record VerificationDecisionRequest(
        @NotBlank(message = "Decision is required") String decision,
        String reason
) {
}
