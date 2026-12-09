package com.myward.resident.entity;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "verification_requests")
public class VerificationRequest extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(name = "request_code", nullable = false, unique = true, length = 32)
    public String requestCode;

    @Column(nullable = false, length = 150)
    public String name;

    @Column(name = "aadhaar_last4", nullable = false, length = 4)
    public String aadhaarLast4;

    @Column(name = "aadhaar_hash", nullable = false, length = 128)
    public String aadhaarHash;

    @Column(name = "phone_number", nullable = false, length = 20)
    public String phoneNumber;

    @Column(nullable = false, columnDefinition = "TEXT")
    public String address;

    @Column(name = "ward_number", nullable = false)
    public Integer wardNumber;

    @Column(name = "photo_attached", nullable = false)
    public boolean photoAttached;

    @Column(name = "photo_url", columnDefinition = "TEXT")
    public String photoUrl;

    @Column(name = "neighbour_contact", nullable = false, length = 120)
    public String neighbourContact;

    @Enumerated(EnumType.STRING)
    @Column(name = "neighbour_status", nullable = false, length = 30)
    public NeighbourStatus neighbourStatus = NeighbourStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(name = "authority_status", nullable = false, length = 30)
    public AuthorityStatus authorityStatus = AuthorityStatus.PENDING;

    @Column(name = "reviewed_by_user_id")
    public Long reviewedByUserId;

    @Column(name = "reviewed_at")
    public OffsetDateTime reviewedAt;

    @Column(name = "rejection_reason", columnDefinition = "TEXT")
    public String rejectionReason;

    @Column(name = "created_at", nullable = false)
    public OffsetDateTime createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) {
            createdAt = OffsetDateTime.now();
        }
    }
}
