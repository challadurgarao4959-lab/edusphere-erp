package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceReportDto {
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private long totalClasses;
    private long classesPresent;
    private double attendancePercentage;
    private List<AttendanceDto> details;
}
