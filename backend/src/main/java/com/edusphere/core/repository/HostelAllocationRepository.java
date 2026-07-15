package com.edusphere.core.repository;

import com.edusphere.core.domain.HostelAllocation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface HostelAllocationRepository extends JpaRepository<HostelAllocation, Long> {
    Optional<HostelAllocation> findByStudentId(Long studentId);
}
