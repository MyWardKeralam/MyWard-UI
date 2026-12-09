package com.myward.auth.repository;

import com.myward.auth.entity.User;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.Locale;
import java.util.Optional;

@ApplicationScoped
public class UserRepository implements PanacheRepository<User> {

    public Optional<User> findByUsernameIgnoreCase(String username) {
        if (username == null || username.isBlank()) {
            return Optional.empty();
        }
        return find("lower(username) = ?1", username.trim().toLowerCase(Locale.ROOT))
                .firstResultOptional();
    }

    public Optional<User> findByVoterId(String voterId) {
        if (voterId == null || voterId.isBlank()) {
            return Optional.empty();
        }
        return find("voterId = ?1", voterId.trim().toUpperCase(Locale.ROOT))
                .firstResultOptional();
    }
}
