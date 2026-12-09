package com.myward.auth.dto;

public record AuthorityRecordDto(
        String id,
        String name,
        String phoneNumber,
        String wardReservation,
        String wardCode,
        String wardReservationCode,
        String panchayatName,
        Integer wardNumber,
        String wardName,
        String wardNumberName,
        String district,
        String officeAddress,
        Integer age,
        String role
) {
}
