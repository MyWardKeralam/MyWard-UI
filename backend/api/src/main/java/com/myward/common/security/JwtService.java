package com.myward.common.security;

import io.smallrye.jwt.build.Jwt;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import java.util.Set;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Issues signed JWT tokens for authenticated residents and ward authorities.
 */
@ApplicationScoped
public class JwtService {

    @ConfigProperty(name = "myward.auth.jwt.issuer", defaultValue = "https://myward.local")
    String issuer;

    @ConfigProperty(name = "myward.auth.jwt.ttl-seconds", defaultValue = "86400")
    long ttlSeconds;

    public String generateToken(
            String subjectId,
            String upn,
            String name,
            String role,
            Integer wardNumber
    ) {
        return Jwt.issuer(issuer)
                .subject(subjectId)
                .upn(upn)
                .groups(Set.of(role))
                .claim("name", name)
                .claim("role", role)
                .claim("wardNumber", wardNumber)
                .expiresIn(Duration.ofSeconds(ttlSeconds))
                .sign();
    }
}
