package com.myward.resident.repository;

import com.myward.resident.entity.VoterRecord;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.Optional;

@ApplicationScoped
public class VoterRecordRepository implements PanacheRepository<VoterRecord> {

    public Optional<VoterRecord> findByVoterId(String normalizedVoterId) {
        if (normalizedVoterId == null || normalizedVoterId.isBlank()) {
            return Optional.empty();
        }
        return find("voterId = ?1", normalizedVoterId).firstResultOptional();
    }
}
