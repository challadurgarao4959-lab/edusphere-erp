package com.edusphere.core.repository;

import com.edusphere.core.domain.BookIssue;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookIssueRepository extends JpaRepository<BookIssue, Long> {
    List<BookIssue> findByUserId(Long userId);
    List<BookIssue> findByReturnDateIsNull();
}
