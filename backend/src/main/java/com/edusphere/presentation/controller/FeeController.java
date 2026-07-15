package com.edusphere.presentation.controller;

import com.edusphere.application.dto.FeeDto;
import com.edusphere.application.dto.PaymentDto;
import com.edusphere.core.service.FeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fees")
@RequiredArgsConstructor
public class FeeController {

    private final FeeService feeService;

    @PostMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'ACCOUNTANT')")
    public ResponseEntity<FeeDto> createFee(@Valid @RequestBody FeeDto dto) {
        return ResponseEntity.ok(feeService.createFee(dto));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'ACCOUNTANT', 'STUDENT', 'PARENT')")
    public ResponseEntity<List<FeeDto>> getFeesByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(feeService.getFeesByStudent(studentId));
    }

    @PostMapping("/payments")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'ACCOUNTANT', 'STUDENT')")
    public ResponseEntity<PaymentDto> processPayment(@Valid @RequestBody PaymentDto dto) {
        return ResponseEntity.ok(feeService.processPayment(dto));
    }

    @GetMapping("/payments/{paymentId}/receipt")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'ACCOUNTANT', 'STUDENT', 'PARENT')")
    public ResponseEntity<byte[]> getPaymentReceipt(@PathVariable Long paymentId) {
        byte[] pdfBytes = feeService.getPaymentReceiptPdf(paymentId);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment", "receipt-" + paymentId + ".pdf");
        headers.setContentLength(pdfBytes.length);

        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }
}
