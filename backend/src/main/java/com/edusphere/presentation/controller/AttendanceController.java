package com.edusphere.presentation.controller;

import com.edusphere.application.dto.AttendanceDto;
import com.edusphere.application.dto.AttendanceReportDto;
import com.edusphere.core.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD')")
    public ResponseEntity<AttendanceDto> recordAttendance(@Valid @RequestBody AttendanceDto dto) {
        return ResponseEntity.ok(attendanceService.recordAttendance(dto));
    }

    @PostMapping("/bulk")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD')")
    public ResponseEntity<List<AttendanceDto>> recordBulkAttendance(@Valid @RequestBody List<AttendanceDto> dtos) {
        return ResponseEntity.ok(attendanceService.recordBulkAttendance(dtos));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'STUDENT', 'PARENT')")
    public ResponseEntity<AttendanceReportDto> getStudentAttendanceReport(
            @PathVariable Long studentId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(attendanceService.getStudentAttendanceReport(studentId, startDate, endDate));
    }

    @GetMapping("/student/{studentId}/subject/{subjectId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'HOD', 'STUDENT', 'PARENT')")
    public ResponseEntity<List<AttendanceDto>> getAttendanceByStudentAndSubject(
            @PathVariable Long studentId,
            @PathVariable Long subjectId) {
        return ResponseEntity.ok(attendanceService.getAttendanceByStudentAndSubject(studentId, subjectId));
    }
}
