package com.myward.resident.dto;

public record VoterRecordDto(
        String voterId,
        String name,
        Integer wardNumber,
        String wardName,
        String houseName,
        String gender,
        Integer age
) {
}
