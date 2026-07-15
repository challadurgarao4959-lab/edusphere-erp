package com.edusphere.core.service;

import com.edusphere.application.dto.ExamDto;
import java.util.List;

public interface ExamService {
    ExamDto createExam(ExamDto dto);
    List<ExamDto> getAllExams();
    List<ExamDto> getExamsBySubject(Long subjectId);
    ExamDto getExamById(Long id);
}
