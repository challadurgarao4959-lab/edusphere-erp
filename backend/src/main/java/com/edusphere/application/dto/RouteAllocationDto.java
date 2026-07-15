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
public class RouteAllocationDto {
    private Long id;
    private Long routeId;
    private String routeName;
    private String startPoint;
    private String endPoint;
    private BigDecimal routeFee;
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private String pickupPoint;
    private LocalDate allocatedDate;
    private String status;
}
