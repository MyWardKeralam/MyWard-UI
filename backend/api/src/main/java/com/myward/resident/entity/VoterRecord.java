package com.myward.resident.entity;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "voter_records")
public class VoterRecord extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(name = "voter_id", nullable = false, unique = true, length = 20)
    public String voterId;

    @Column(nullable = false, length = 150)
    public String name;

    @Column(name = "ward_number", nullable = false)
    public Integer wardNumber;

    @Column(name = "ward_name", nullable = false, length = 120)
    public String wardName;

    @Column(name = "house_name", nullable = false, length = 200)
    public String houseName;

    @Column(nullable = false, length = 20)
    public String gender;

    @Column(nullable = false)
    public Integer age;

    @Column(name = "created_at", nullable = false)
    public OffsetDateTime createdAt;
}
