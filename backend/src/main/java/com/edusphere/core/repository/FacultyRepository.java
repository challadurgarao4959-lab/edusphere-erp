package com.edusphere.core.repository;

import com.edusphere.core.domain.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    Optional<Faculty> findByEmployeeId(String employeeId);
    Optional<Faculty> findByUserEmail(String email);
    List<Faculty> findByDepartmentId(Long departmentId);
}
