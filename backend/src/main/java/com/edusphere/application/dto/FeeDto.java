package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeeDto {
    private Long id;
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private Long feeCategoryId;
    private String feeCategoryName;
    private BigDecimal amount;
    private LocalDate dueDate;
    private BigDecimal paidAmount;
    private String status; // UNPAID, PARTIAL, PAID
}
