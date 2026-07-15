package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.ZonedDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamDto {
    private Long id;
    private String name;
    private String type; // INTERNAL, EXTERNAL, PRACTICAL
    private Long subjectId;
    private String subjectName;
    private ZonedDateTime examDate;
    private Integer maxMarks;
    private Integer passingMarks;
}
