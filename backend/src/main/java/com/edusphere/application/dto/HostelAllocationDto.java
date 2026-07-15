package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HostelAllocationDto {
    private Long id;
    private Long hostelId;
    private String hostelName;
    private Long roomId;
    private String roomNumber;
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private LocalDate allocatedDate;
    private LocalDate vacatedDate;
    private String status;
}
