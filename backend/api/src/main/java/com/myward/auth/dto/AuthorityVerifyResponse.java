package com.myward.auth.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record AuthorityVerifyResponse(
        boolean found,
        AuthorityRecordDto record,
        String token
) {
    public static AuthorityVerifyResponse notFound() {
        return new AuthorityVerifyResponse(false, null, null);
    }

    public static AuthorityVerifyResponse matched(AuthorityRecordDto record, String token) {
        return new AuthorityVerifyResponse(true, record, token);
    }
}
