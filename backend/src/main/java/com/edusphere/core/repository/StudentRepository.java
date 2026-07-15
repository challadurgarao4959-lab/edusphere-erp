package com.edusphere.core.repository;

import com.edusphere.core.domain.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByRollNumber(String rollNumber);
    Optional<Student> findByUserEmail(String email);

    @Query("SELECT COUNT(s) FROM Student s WHERE s.branch.id = :branchId")
    long countByBranchId(@Param("branchId") Long branchId);
}
