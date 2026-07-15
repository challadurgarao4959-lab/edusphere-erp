package com.edusphere.core.repository;

import com.edusphere.core.domain.RouteAllocation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface RouteAllocationRepository extends JpaRepository<RouteAllocation, Long> {
    Optional<RouteAllocation> findByStudentId(Long studentId);
}
