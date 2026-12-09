package com.myward.auth.service;

import com.myward.auth.dto.AuthorityRecordDto;
import com.myward.auth.dto.AuthorityVerifyRequest;
import com.myward.auth.dto.AuthorityVerifyResponse;
import com.myward.auth.dto.AuthResponse;
import com.myward.auth.dto.LoginRequest;
import com.myward.auth.dto.RegisterRequest;
import com.myward.auth.dto.UserDto;
import com.myward.auth.entity.User;
import com.myward.auth.entity.UserRole;
import com.myward.auth.entity.UserStatus;
import com.myward.auth.entity.WardMember;
import com.myward.auth.mapper.AuthMapper;
import com.myward.auth.repository.UserRepository;
import com.myward.auth.repository.WardMemberRepository;
import com.myward.common.exception.ApiException;
import com.myward.common.security.JwtService;
import com.myward.common.util.ValidationUtils;
import com.myward.resident.entity.VoterRecord;
import com.myward.resident.repository.VoterRecordRepository;
import io.quarkus.elytron.security.common.BcryptUtil;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.core.Response;
import java.util.Locale;

@ApplicationScoped
public class AuthService {

    @Inject
    UserRepository userRepository;

    @Inject
    VoterRecordRepository voterRecordRepository;

    @Inject
    WardMemberRepository wardMemberRepository;

    @Inject
    JwtService jwtService;

    @Transactional
    public AuthResponse registerResident(RegisterRequest request) {
        String normalizedVoterId = ValidationUtils.normalizeVoterId(request.voterId());
        if (!ValidationUtils.isValidVoterIdFormat(normalizedVoterId)) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_VOTER_ID",
                    "Voter ID format is invalid"
            );
        }

        if (!ValidationUtils.isValidPassword(request.password())) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "WEAK_PASSWORD",
                    "Password must be at least 8 characters with uppercase, lowercase, and special character"
            );
        }

        VoterRecord voterRecord = voterRecordRepository.findByVoterId(normalizedVoterId)
                .orElseThrow(() -> new ApiException(
                        Response.Status.BAD_REQUEST,
                        "VOTER_NOT_FOUND",
                        "Voter ID not found in electoral roll"
                ));

        if (userRepository.findByVoterId(normalizedVoterId).isPresent()) {
            throw new ApiException(
                    Response.Status.CONFLICT,
                    "VOTER_ALREADY_REGISTERED",
                    "An account is already registered with this Voter ID"
            );
        }

        String rawUsername = (request.username() != null && !request.username().isBlank())
                ? request.username().trim().toLowerCase(Locale.ROOT)
                : ValidationUtils.generateUsername(request.name(), voterRecord.wardNumber);

        if (rawUsername.isBlank()) {
            throw new ApiException(
                    Response.Status.BAD_REQUEST,
                    "INVALID_USERNAME",
                    "Unable to derive a valid username"
            );
        }

        if (userRepository.findByUsernameIgnoreCase(rawUsername).isPresent()) {
            throw new ApiException(
                    Response.Status.CONFLICT,
                    "USERNAME_EXISTS",
                    "Username already exists"
            );
        }

        User user = new User();
        user.name = request.name().trim();
        user.voterId = normalizedVoterId;
        user.wardNumber = voterRecord.wardNumber;
        user.wardName = voterRecord.wardName;
        user.houseName = voterRecord.houseName;
        user.gender = voterRecord.gender;
        user.age = voterRecord.age;
        user.username = rawUsername;
        user.passwordHash = BcryptUtil.bcryptHash(request.password());
        user.role = UserRole.RESIDENT;
        user.status = UserStatus.ACTIVE;

        userRepository.persist(user);

        UserDto userDto = AuthMapper.toUserDto(user);
        String token = jwtService.generateToken(
                String.valueOf(user.id),
                user.username,
                user.name,
                user.role.name(),
                user.wardNumber
        );
        return AuthResponse.success(userDto, token);
    }

    public AuthResponse loginResident(LoginRequest request) {
        User user = userRepository.findByUsernameIgnoreCase(request.username())
                .orElseThrow(() -> new ApiException(
                        Response.Status.UNAUTHORIZED,
                        "INVALID_CREDENTIALS",
                        "Invalid username or password"
                ));

        if (user.passwordHash == null || !BcryptUtil.matches(request.password(), user.passwordHash)) {
            throw new ApiException(
                    Response.Status.UNAUTHORIZED,
                    "INVALID_CREDENTIALS",
                    "Invalid username or password"
            );
        }

        if (user.status != UserStatus.ACTIVE) {
            throw new ApiException(
                    Response.Status.FORBIDDEN,
                    "ACCOUNT_NOT_ACTIVE",
                    "Account is not active (status: " + user.status + ")"
            );
        }

        UserDto userDto = AuthMapper.toUserDto(user);
        String token = jwtService.generateToken(
                String.valueOf(user.id),
                user.username,
                user.name,
                user.role.name(),
                user.wardNumber
        );
        return AuthResponse.success(userDto, token);
    }

    public AuthorityVerifyResponse verifyAuthority(AuthorityVerifyRequest request) {
        String targetName = ValidationUtils.normalizeNameForMatch(request.name());
        String targetPhone = ValidationUtils.normalizePhone(request.phoneNumber());
        String targetCode = request.wardReservationCode().trim().toUpperCase(Locale.ROOT);

        if (targetName.isEmpty() || targetPhone.isEmpty() || targetCode.isEmpty()) {
            return AuthorityVerifyResponse.notFound();
        }

        WardMember matched = wardMemberRepository.findAllMembers().stream()
                .filter(member -> {
                    boolean nameMatches = ValidationUtils.normalizeNameForMatch(member.name).equals(targetName);
                    boolean phoneMatches = ValidationUtils.normalizePhone(member.phoneNumber).equals(targetPhone);
                    boolean codeMatches = member.wardCode.equalsIgnoreCase(targetCode)
                            || member.getWardReservationCode().equalsIgnoreCase(targetCode);
                    return nameMatches && phoneMatches && codeMatches;
                })
                .findFirst()
                .orElse(null);

        if (matched == null) {
            return AuthorityVerifyResponse.notFound();
        }

        AuthorityRecordDto dto = AuthMapper.toAuthorityRecordDto(matched);
        String token = jwtService.generateToken(
                dto.id(),
                matched.wardCode,
                matched.name,
                UserRole.AUTHORITY.name(),
                matched.wardNumber
        );
        return AuthorityVerifyResponse.matched(dto, token);
    }

    public UserDto getUserByUsername(String username) {
        User user = userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new ApiException(
                        Response.Status.NOT_FOUND,
                        "USER_NOT_FOUND",
                        "User not found"
                ));
        return AuthMapper.toUserDto(user);
    }
}
