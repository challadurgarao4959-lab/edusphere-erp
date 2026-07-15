package com.edusphere.core.repository;

import com.edusphere.core.domain.Parent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ParentRepository extends JpaRepository<Parent, Long> {
    Optional<Parent> findByUserEmail(String email);
}
