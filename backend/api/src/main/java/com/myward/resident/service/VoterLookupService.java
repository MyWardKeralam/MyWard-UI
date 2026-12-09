package com.myward.resident.service;

import com.myward.common.util.ValidationUtils;
import com.myward.resident.dto.VoterLookupResponse;
import com.myward.resident.mapper.ResidentMapper;
import com.myward.resident.repository.VoterRecordRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

@ApplicationScoped
public class VoterLookupService {

    @Inject
    VoterRecordRepository voterRecordRepository;

    public VoterLookupResponse lookupByVoterId(String voterId) {
        String normalized = ValidationUtils.normalizeVoterId(voterId);
        if (!ValidationUtils.isValidVoterIdFormat(normalized)) {
            return VoterLookupResponse.notFound();
        }
        return voterRecordRepository.findByVoterId(normalized)
                .map(ResidentMapper::toVoterRecordDto)
                .map(VoterLookupResponse::matched)
                .orElseGet(VoterLookupResponse::notFound);
    }
}
