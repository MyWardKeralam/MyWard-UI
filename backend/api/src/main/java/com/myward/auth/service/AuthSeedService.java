package com.myward.auth.service;

import com.myward.auth.entity.User;
import com.myward.auth.entity.UserRole;
import com.myward.auth.entity.UserStatus;
import com.myward.auth.entity.WardMember;
import com.myward.auth.repository.UserRepository;
import com.myward.auth.repository.WardMemberRepository;
import com.myward.resident.entity.VoterRecord;
import com.myward.resident.repository.VoterRecordRepository;
import io.quarkus.elytron.security.common.BcryptUtil;
import io.quarkus.runtime.Startup;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import java.time.OffsetDateTime;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Seeds sample electoral roll, ward member, and demo resident records in dev/test
 * when enabled so authentication endpoints can be tested before DB migrations are finalized.
 */
@ApplicationScoped
public class AuthSeedService {

    @ConfigProperty(name = "myward.auth.seed-demo-user", defaultValue = "true")
    boolean seedDemoUser;

    @Inject
    UserRepository userRepository;

    @Inject
    VoterRecordRepository voterRecordRepository;

    @Inject
    WardMemberRepository wardMemberRepository;

    @Startup
    @Transactional
    void seedDemoData() {
        if (!seedDemoUser) {
            return;
        }
        seedVoterRecords();
        seedWardMembers();
        seedDemoResident();
        seedDemoAuthority();
    }

    private void seedVoterRecords() {
        if (voterRecordRepository.count() > 0) {
            return;
        }
        persistVoter("KRL1045821", "Arun Kumar", 4, "Green Valley", "Thekkedathu House", "Male", 34);
        persistVoter("KRL1045822", "Meera Nair", 7, "Palarivattom North", "Sreevilasam", "Female", 29);
        persistVoter("KRL1045823", "Fathima Beevi", 12, "Kakkanad Central", "Puthanveedu", "Female", 46);
        persistVoter("KRL1045824", "Rahul Menon", 2, "Edappally East", "Nandanam", "Male", 41);
    }

    private void persistVoter(
            String voterId,
            String name,
            int wardNumber,
            String wardName,
            String houseName,
            String gender,
            int age
    ) {
        VoterRecord record = new VoterRecord();
        record.voterId = voterId;
        record.name = name;
        record.wardNumber = wardNumber;
        record.wardName = wardName;
        record.houseName = houseName;
        record.gender = gender;
        record.age = age;
        record.createdAt = OffsetDateTime.now();
        voterRecordRepository.persist(record);
    }

    private void seedWardMembers() {
        if (wardMemberRepository.count() > 0) {
            return;
        }
        persistWardMember(
                "SUNITHA. R",
                "9605800684",
                "WOMEN",
                "G09076001",
                "Nemmara Grama Panchayath",
                1,
                "AYINAMPADAM",
                "PALAKKAD",
                "721, THOTTAMKULAM HOUSE, Muthalappara, Nemmara (P.O), PIN: 678508",
                42
        );
        persistWardMember(
                "RAJESH. K",
                "9847012345",
                "GENERAL",
                "G09076004",
                "Nemmara Grama Panchayath",
                4,
                "VALLANGI",
                "PALAKKAD",
                "142, KIZHAKKETHIL HOUSE, Vallangi, Nemmara (P.O), PIN: 678508",
                47
        );
    }

    private void persistWardMember(
            String name,
            String phoneNumber,
            String wardReservation,
            String wardCode,
            String panchayatName,
            int wardNumber,
            String wardName,
            String district,
            String officeAddress,
            int age
    ) {
        WardMember member = new WardMember();
        member.name = name;
        member.phoneNumber = phoneNumber;
        member.wardReservation = wardReservation;
        member.wardCode = wardCode;
        member.panchayatName = panchayatName;
        member.wardNumber = wardNumber;
        member.wardName = wardName;
        member.district = district;
        member.officeAddress = officeAddress;
        member.age = age;
        member.createdAt = OffsetDateTime.now();
        wardMemberRepository.persist(member);
    }

    private void seedDemoResident() {
        if (userRepository.findByUsernameIgnoreCase("arun.kumar_w04").isPresent()) {
            return;
        }

        User demo = new User();
        demo.username = "arun.kumar_w04";
        demo.passwordHash = BcryptUtil.bcryptHash("Password@1");
        demo.role = UserRole.RESIDENT;
        demo.status = UserStatus.ACTIVE;
        demo.name = "Arun Kumar";
        demo.voterId = "KRL1045821";
        demo.wardNumber = 4;
        demo.wardName = "Green Valley";
        demo.houseName = "Thekkedathu House";
        demo.gender = "Male";
        demo.age = 34;

        userRepository.persist(demo);
    }

    private void seedDemoAuthority() {
        if (userRepository.findByUsernameIgnoreCase("rajesh.k_w04").isPresent()) {
            return;
        }

        WardMember rajesh = wardMemberRepository.findAllMembers().stream()
                .filter(member -> "G09076004".equalsIgnoreCase(member.wardCode))
                .findFirst()
                .orElse(null);

        User demo = new User();
        demo.username = "rajesh.k_w04";
        demo.passwordHash = BcryptUtil.bcryptHash("Password@1");
        demo.role = UserRole.AUTHORITY;
        demo.status = UserStatus.ACTIVE;
        demo.name = rajesh != null ? rajesh.name : "RAJESH. K";
        demo.phoneNumber = rajesh != null ? rajesh.phoneNumber : "9847012345";
        demo.wardNumber = rajesh != null ? rajesh.wardNumber : 4;
        demo.wardName = rajesh != null ? rajesh.wardName : "VALLANGI";
        demo.age = rajesh != null ? rajesh.age : 47;

        userRepository.persist(demo);
        if (rajesh != null) {
            rajesh.userId = demo.id;
        }
    }
}
