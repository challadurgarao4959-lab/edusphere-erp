package com.edusphere.core.service;

import com.edusphere.application.dto.MarkDto;
import com.edusphere.application.dto.StudentMarksReportDto;
import java.util.List;

public interface MarksService {
    MarkDto recordMarks(MarkDto dto);
    List<MarkDto> recordBulkMarks(List<MarkDto> dtos);
    StudentMarksReportDto getStudentPerformance(Long studentId);
    List<MarkDto> getMarksByExam(Long examId);
}
