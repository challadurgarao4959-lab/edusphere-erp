package com.edusphere.core.repository;

import com.edusphere.core.domain.FeeCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FeeCategoryRepository extends JpaRepository<FeeCategory, Long> {
    Optional<FeeCategory> findByName(String name);
}
