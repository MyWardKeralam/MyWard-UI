package com.myward.resident.service;

import com.myward.common.exception.ApiException;
import com.myward.common.util.ValidationUtils;
import com.myward.resident.dto.NeighbourConfirmRequest;
import com.myward.resident.dto.NoVoterIdRegisterRequest;
import com.myward.resident.dto.VerificationDecisionRequest;
import com.myward.resident.dto.VerificationRequestDto;
import com.myward.resident.entity.AuthorityStatus;
import com.myward.resident.entity.NeighbourStatus;
import com.myward.resident.entity.VerificationRequest;
import com.myward.resident.mapper.ResidentMapper;
import com.myward.resident.repository.VerificationRequestRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.core.Response;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;

@ApplicationScoped
public class VerificationRequestService {

    @Inject
    VerificationRequestRepository verificationRequestRepository;

    @Transactional
    public VerificationRequestDto submitNoVoterIdRequest(NoVoterIdRegisterRequest request) {
        if (!ValidationUtils.isValidAadhaar(request.aadhaar())) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_AADHAAR",
                    "Aadhaar number must be exactly 12 digits"
            );
        }
        if (!ValidationUtils.isValidPhoneNumber(request.phone())) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_PHONE",
                    "Phone number must be 10 digits"
            );
        }
        if (!request.photoAttached()) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "PHOTO_REQUIRED",
                    "A photo proof must be attached"
            );
        }

        String digitsAadhaar = ValidationUtils.normalizeDigits(request.aadhaar());
        String last4 = digitsAadhaar.substring(digitsAadhaar.length() - 4);

        VerificationRequest entity = new VerificationRequest();
        entity.requestCode = generateRequestCode(request.wardNumber());
        entity.name = request.name().trim();
        entity.aadhaarLast4 = last4;
        entity.aadhaarHash = ValidationUtils.sha256Hex(digitsAadhaar);
        entity.phoneNumber = ValidationUtils.normalizeDigits(request.phone());
        entity.address = request.address().trim();
        entity.wardNumber = request.wardNumber();
        entity.photoAttached = true;
        entity.photoUrl = request.photoUrl();
        entity.neighbourContact = request.neighbourContact().trim();
        entity.neighbourStatus = NeighbourStatus.PENDING;
        entity.authorityStatus = AuthorityStatus.PENDING;

        verificationRequestRepository.persist(entity);
        return ResidentMapper.toVerificationRequestDto(entity);
    }

    @Transactional
    public VerificationRequestDto confirmNeighbour(String requestCode, NeighbourConfirmRequest request) {
        VerificationRequest entity = verificationRequestRepository.findByRequestCode(requestCode)
                .orElseThrow(() -> new ApiException(
                        Response.Status.NOT_FOUND,
                        "REQUEST_NOT_FOUND",
                        "Verification request not found"
                ));

        entity.neighbourStatus = request.approved()
                ? NeighbourStatus.APPROVED
                : NeighbourStatus.REJECTED;
        return ResidentMapper.toVerificationRequestDto(entity);
    }

    public List<VerificationRequestDto> listRequests(Integer wardNumber, String status) {
        AuthorityStatus parsedStatus = null;
        if (status != null && !status.isBlank()) {
            try {
                parsedStatus = AuthorityStatus.valueOf(status.trim().toUpperCase(Locale.ROOT));
            } catch (IllegalArgumentException e) {
                throw new ApiException(
                        Response.Status.BAD_REQUEST,
                        "INVALID_STATUS",
                        "Status must be PENDING, APPROVED, or REJECTED"
                );
            }
        }
        return verificationRequestRepository.findByWardAndStatus(wardNumber, parsedStatus)
                .stream()
                .map(ResidentMapper::toVerificationRequestDto)
                .toList();
    }

    @Transactional
    public VerificationRequestDto decideRequest(String requestCode, VerificationDecisionRequest request) {
        VerificationRequest entity = verificationRequestRepository.findByRequestCode(requestCode)
                .orElseThrow(() -> new ApiException(
                        Response.Status.NOT_FOUND,
                        "REQUEST_NOT_FOUND",
                        "Verification request not found"
                ));

        AuthorityStatus decision;
        try {
            decision = AuthorityStatus.valueOf(request.decision().trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException e) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_DECISION",
                    "Decision must be APPROVED or REJECTED"
            );
        }

        if (decision == AuthorityStatus.PENDING) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_DECISION",
                    "Decision must be APPROVED or REJECTED"
            );
        }

        if (decision == AuthorityStatus.APPROVED && entity.neighbourStatus != NeighbourStatus.APPROVED) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "NEIGHBOUR_APPROVAL_REQUIRED",
                    "Neighbour verification must be approved before authority approval"
            );
        }

        entity.authorityStatus = decision;
        entity.reviewedAt = OffsetDateTime.now();
        entity.rejectionReason = decision == AuthorityStatus.REJECTED ? request.reason() : null;

        return ResidentMapper.toVerificationRequestDto(entity);
    }

    private String generateRequestCode(Integer wardNumber) {
        int random = ThreadLocalRandom.current().nextInt(1000, 10000);
        return String.format("REQ-W%02d-%04d", wardNumber, random);
    }
}
