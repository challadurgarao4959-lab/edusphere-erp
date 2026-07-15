package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarkDto {
    private Long id;
    private Long examId;
    private String examName;
    private String examType; // INTERNAL, EXTERNAL, PRACTICAL
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private Long subjectId;
    private String subjectName;
    private Integer subjectCredits;
    private BigDecimal marksObtained;
    private String grade;
    private String remarks;
}
