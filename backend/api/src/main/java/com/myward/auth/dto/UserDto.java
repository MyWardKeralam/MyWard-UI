package com.myward.auth.dto;

public record UserDto(
        String id,
        String name,
        String voterId,
        Integer wardNumber,
        String wardName,
        String houseName,
        String gender,
        Integer age,
        String username,
        String role
) {
}
