package com.myward.auth.entity;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "users")
public class User extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(unique = true, length = 100)
    public String username;

    @Column(name = "password_hash", length = 255)
    public String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    public UserRole role = UserRole.RESIDENT;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    public UserStatus status = UserStatus.ACTIVE;

    @Column(nullable = false, length = 150)
    public String name;

    @Column(name = "voter_id", unique = true, length = 20)
    public String voterId;

    @Column(name = "ward_number", nullable = false)
    public Integer wardNumber;

    @Column(name = "ward_name", nullable = false, length = 120)
    public String wardName;

    @Column(name = "house_name", length = 200)
    public String houseName;

    @Column(length = 20)
    public String gender;

    public Integer age;

    @Column(name = "phone_number", length = 20)
    public String phoneNumber;

    @Column(name = "created_at", nullable = false)
    public OffsetDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    public OffsetDateTime updatedAt;

    @PrePersist
    void onCreate() {
        OffsetDateTime now = OffsetDateTime.now();
        if (createdAt == null) {
            createdAt = now;
        }
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = OffsetDateTime.now();
    }
}
