package com.myward.resident.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record VoterLookupResponse(
        boolean found,
        VoterRecordDto record
) {
    public static VoterLookupResponse notFound() {
        return new VoterLookupResponse(false, null);
    }

    public static VoterLookupResponse matched(VoterRecordDto record) {
        return new VoterLookupResponse(true, record);
    }
}
