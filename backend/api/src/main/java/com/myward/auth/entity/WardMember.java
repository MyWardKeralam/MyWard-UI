package com.myward.auth.entity;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "ward_members")
public class WardMember extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(name = "user_id")
    public Long userId;

    @Column(nullable = false, length = 150)
    public String name;

    @Column(name = "phone_number", nullable = false, length = 20)
    public String phoneNumber;

    @Column(name = "ward_reservation", nullable = false, length = 32)
    public String wardReservation;

    @Column(name = "ward_code", nullable = false, unique = true, length = 32)
    public String wardCode;

    @Column(name = "panchayat_name", nullable = false, length = 150)
    public String panchayatName;

    @Column(name = "ward_number", nullable = false)
    public Integer wardNumber;

    @Column(name = "ward_name", nullable = false, length = 120)
    public String wardName;

    @Column(nullable = false, length = 100)
    public String district;

    @Column(name = "office_address", nullable = false, columnDefinition = "TEXT")
    public String officeAddress;

    public Integer age;

    @Column(name = "created_at", nullable = false)
    public OffsetDateTime createdAt;

    public String getWardReservationCode() {
        return wardReservation + " • " + wardCode;
    }

    public String getWardNumberName() {
        return String.format("Ward No. %03d (%s)", wardNumber, wardName);
    }
}
