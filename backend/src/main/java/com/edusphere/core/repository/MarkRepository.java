package com.edusphere.core.repository;

import com.edusphere.core.domain.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    List<Mark> findByExamId(Long examId);
    Optional<Mark> findByExamIdAndStudentId(Long examId, Long studentId);
}
