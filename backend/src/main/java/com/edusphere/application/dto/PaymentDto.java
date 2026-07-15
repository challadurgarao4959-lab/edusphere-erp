package com.edusphere.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.ZonedDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentDto {
    private Long id;
    private Long feeId;
    private String feeCategoryName;
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private BigDecimal amount;
    private ZonedDateTime paymentDate;
    private String transactionId;
    private String paymentMethod; // CARD, UPI, NET_BANKING, CASH
    private String status; // SUCCESS, FAILED
}
