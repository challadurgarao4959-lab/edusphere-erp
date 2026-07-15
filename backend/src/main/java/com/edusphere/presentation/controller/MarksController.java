package com.edusphere.presentation.controller;

import com.edusphere.application.dto.MarkDto;
import com.edusphere.application.dto.StudentMarksReportDto;
import com.edusphere.core.service.MarksService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/marks")
@RequiredArgsConstructor
public class MarksController {

    private final MarksService marksService;

    @PostMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'EXAM_CELL')")
    public ResponseEntity<MarkDto> recordMark(@Valid @RequestBody MarkDto dto) {
        return ResponseEntity.ok(marksService.recordMarks(dto));
    }

    @PostMapping("/bulk")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'EXAM_CELL')")
    public ResponseEntity<List<MarkDto>> recordBulkMarks(@Valid @RequestBody List<MarkDto> dtos) {
        return ResponseEntity.ok(marksService.recordBulkMarks(dtos));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'STUDENT', 'PARENT', 'EXAM_CELL')")
    public ResponseEntity<StudentMarksReportDto> getStudentPerformance(@PathVariable Long studentId) {
        return ResponseEntity.ok(marksService.getStudentPerformance(studentId));
    }

    @GetMapping("/exam/{examId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'EXAM_CELL')")
    public ResponseEntity<List<MarkDto>> getMarksByExam(@PathVariable Long examId) {
        return ResponseEntity.ok(marksService.getMarksByExam(examId));
    }
}
