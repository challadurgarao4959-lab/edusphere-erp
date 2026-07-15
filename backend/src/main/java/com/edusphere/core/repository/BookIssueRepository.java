package com.edusphere.core.repository;

import com.edusphere.core.domain.BookIssue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookIssueRepository extends JpaRepository<BookIssue, Long> {
    List<BookIssue> findByUserId(Long userId);
    List<BookIssue> findByReturnDateIsNull();
}
