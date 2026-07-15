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
public class StudentMarksReportDto {
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private double sgpa;
    private double cgpa;
    private List<MarkDto> marksList;
}
