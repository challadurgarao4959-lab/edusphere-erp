package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentResponse {
    private Long id;
    private String rollNumber;
    private String admissionNumber;
    private String firstName;
    private String lastName;
    private String email;
    private String branchName;
    private Integer semester;
    private String section;
}
