package com.edusphere.core.repository;

import com.edusphere.core.domain.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByRollNumber(String rollNumber);
    Optional<Student> findByUserEmail(String email);

    @Query("SELECT COUNT(s) FROM Student s WHERE s.branch.id = :branchId")
    long countByBranchId(@Param("branchId") Long branchId);
}
