package com.myward.auth.repository;

import com.myward.auth.entity.WardMember;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.List;

@ApplicationScoped
public class WardMemberRepository implements PanacheRepository<WardMember> {

    public List<WardMember> findAllMembers() {
        return listAll();
    }
}
