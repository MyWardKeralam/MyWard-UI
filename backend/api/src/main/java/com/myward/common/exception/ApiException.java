package com.myward.common.exception;

import jakarta.ws.rs.core.Response;

/**
 * Domain exception carrying an HTTP status and a machine-readable errorCode
 * matching the frontend error codes (e.g., USERNAME_EXISTS, INVALID_CREDENTIALS).
 */
public class ApiException extends RuntimeException {

    private final Response.Status status;
    private final String errorCode;

    public ApiException(Response.Status status, String errorCode, String message) {
        super(message);
        this.status = status;
        this.errorCode = errorCode;
    }

    public Response.Status getStatus() {
        return status;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
