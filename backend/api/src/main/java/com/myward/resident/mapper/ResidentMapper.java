package com.myward.resident.mapper;

import com.myward.resident.dto.VerificationRequestDto;
import com.myward.resident.dto.VoterRecordDto;
import com.myward.resident.entity.VerificationRequest;
import com.myward.resident.entity.VoterRecord;

public final class ResidentMapper {

    private ResidentMapper() {
    }

    public static VoterRecordDto toVoterRecordDto(VoterRecord record) {
        return new VoterRecordDto(
                record.voterId,
                record.name,
                record.wardNumber,
                record.wardName,
                record.houseName,
                record.gender,
                record.age
        );
    }

    public static VerificationRequestDto toVerificationRequestDto(VerificationRequest entity) {
        return new VerificationRequestDto(
                entity.requestCode,
                entity.name,
                entity.aadhaarLast4,
                entity.phoneNumber,
                entity.address,
                entity.wardNumber,
                entity.photoAttached,
                entity.photoUrl,
                entity.neighbourContact,
                entity.neighbourStatus.name(),
                entity.authorityStatus.name(),
                entity.rejectionReason,
                entity.createdAt
        );
    }
}
