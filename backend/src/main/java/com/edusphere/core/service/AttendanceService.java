package com.edusphere.core.service;

import com.edusphere.application.dto.AttendanceDto;
import com.edusphere.application.dto.AttendanceReportDto;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    AttendanceDto recordAttendance(AttendanceDto dto);
    List<AttendanceDto> recordBulkAttendance(List<AttendanceDto> dtos);
    AttendanceReportDto getStudentAttendanceReport(Long studentId, LocalDate start, LocalDate end);
    List<AttendanceDto> getAttendanceByStudentAndSubject(Long studentId, Long subjectId);
}
