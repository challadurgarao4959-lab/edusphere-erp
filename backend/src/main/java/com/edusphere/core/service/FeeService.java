package com.edusphere.core.service;

import com.edusphere.application.dto.FeeDto;
import com.edusphere.application.dto.PaymentDto;
import java.util.List;

public interface FeeService {
    FeeDto createFee(FeeDto dto);
    List<FeeDto> getFeesByStudent(Long studentId);
    PaymentDto processPayment(PaymentDto dto);
    byte[] getPaymentReceiptPdf(Long paymentId);
}
