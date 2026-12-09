package com.myward.resident.repository;

import com.myward.resident.entity.AuthorityStatus;
import com.myward.resident.entity.VerificationRequest;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import io.quarkus.panache.common.Sort;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.List;
import java.util.Optional;

@ApplicationScoped
public class VerificationRequestRepository implements PanacheRepository<VerificationRequest> {

    public Optional<VerificationRequest> findByRequestCode(String requestCode) {
        if (requestCode == null || requestCode.isBlank()) {
            return Optional.empty();
        }
        return find("requestCode = ?1", requestCode.trim().toUpperCase())
                .firstResultOptional();
    }

    public List<VerificationRequest> findByWardAndStatus(Integer wardNumber, AuthorityStatus status) {
        if (wardNumber != null && status != null) {
            return list("wardNumber = ?1 and authorityStatus = ?2",
                    Sort.descending("createdAt"), wardNumber, status);
        }
        if (wardNumber != null) {
            return list("wardNumber = ?1", Sort.descending("createdAt"), wardNumber);
        }
        if (status != null) {
            return list("authorityStatus = ?1", Sort.descending("createdAt"), status);
        }
        return listAll(Sort.descending("createdAt"));
    }
}
