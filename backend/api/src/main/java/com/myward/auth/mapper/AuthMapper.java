package com.myward.auth.mapper;

import com.myward.auth.dto.AuthorityRecordDto;
import com.myward.auth.dto.UserDto;
import com.myward.auth.entity.User;
import com.myward.auth.entity.UserRole;
import com.myward.auth.entity.WardMember;
import java.util.Locale;

public final class AuthMapper {

    private AuthMapper() {
    }

    public static UserDto toUserDto(User user) {
        String idPrefix = user.role == UserRole.AUTHORITY ? "auth-" : "res-";
        return new UserDto(
                user.id != null ? idPrefix + user.id : null,
                user.name,
                user.voterId,
                user.wardNumber,
                user.wardName,
                user.houseName,
                user.gender,
                user.age,
                user.username,
                user.role.name().toLowerCase(Locale.ROOT)
        );
    }

    public static AuthorityRecordDto toAuthorityRecordDto(WardMember member) {
        return new AuthorityRecordDto(
                member.id != null ? String.format("auth-%03d", member.id) : null,
                member.name,
                member.phoneNumber,
                member.wardReservation,
                member.wardCode,
                member.getWardReservationCode(),
                member.panchayatName,
                member.wardNumber,
                member.wardName,
                member.getWardNumberName(),
                member.district,
                member.officeAddress,
                member.age,
                "authority"
        );
    }
}
