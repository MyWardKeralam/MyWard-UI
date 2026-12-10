package com.myward.resident.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.OffsetDateTime;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record VerificationRequestDto(
                String requestId,
                String name,
                String aadhaarLast4,
                String phone,
                String address,
                Integer wardNumber,
                boolean photoAttached,
                String photoUrl,
                String authorityStatus,
                String rejectionReason,
                OffsetDateTime createdAt) {
}
