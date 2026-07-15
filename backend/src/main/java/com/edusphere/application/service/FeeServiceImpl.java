package com.edusphere.application.service;

import com.edusphere.application.dto.FeeDto;
import com.edusphere.application.dto.PaymentDto;
import com.edusphere.core.domain.*;
import com.edusphere.core.repository.*;
import com.edusphere.core.service.FeeService;
import com.edusphere.infrastructure.reports.PdfGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.ZonedDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FeeServiceImpl implements FeeService {

    private final FeeRepository feeRepository;
    private final PaymentRepository paymentRepository;
    private final StudentRepository studentRepository;
    private final FeeCategoryRepository feeCategoryRepository;

    @Override
    @Transactional
    public FeeDto createFee(FeeDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        FeeCategory category = feeCategoryRepository.findById(dto.getFeeCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Fee Category not found"));

        Fee fee = Fee.builder()
                .student(student)
                .feeCategory(category)
                .amount(dto.getAmount())
                .dueDate(dto.getDueDate())
                .paidAmount(BigDecimal.ZERO)
                .status("UNPAID")
                .build();

        Fee saved = feeRepository.save(fee);
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FeeDto> getFeesByStudent(Long studentId) {
        return feeRepository.findByStudentId(studentId).stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public PaymentDto processPayment(PaymentDto dto) {
        Fee fee = feeRepository.findById(dto.getFeeId())
                .orElseThrow(() -> new IllegalArgumentException("Fee invoice not found"));

        BigDecimal newPaidAmount = fee.getPaidAmount().add(dto.getAmount());
        if (newPaidAmount.compareTo(fee.getAmount()) > 0) {
            throw new IllegalArgumentException("Payment amount exceeds outstanding balance");
        }

        fee.setPaidAmount(newPaidAmount);
        if (newPaidAmount.compareTo(fee.getAmount()) >= 0) {
            fee.setStatus("PAID");
        } else if (newPaidAmount.compareTo(BigDecimal.ZERO) > 0) {
            fee.setStatus("PARTIAL");
        } else {
            fee.setStatus("UNPAID");
        }

        feeRepository.save(fee);

        Payment payment = Payment.builder()
                .fee(fee)
                .amount(dto.getAmount())
                .paymentDate(ZonedDateTime.now())
                .transactionId(UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase())
                .paymentMethod(dto.getPaymentMethod())
                .status("SUCCESS")
                .build();

        Payment saved = paymentRepository.save(payment);
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] getPaymentReceiptPdf(Long paymentId) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new IllegalArgumentException("Payment record not found"));
        return PdfGenerator.generatePaymentReceipt(payment);
    }

    private FeeDto mapToDto(Fee fee) {
        return FeeDto.builder()
                .id(fee.getId())
                .studentId(fee.getStudent().getId())
                .studentName(fee.getStudent().getUser().getFirstName() + " " + fee.getStudent().getUser().getLastName())
                .rollNumber(fee.getStudent().getRollNumber())
                .feeCategoryId(fee.getFeeCategory().getId())
                .feeCategoryName(fee.getFeeCategory().getName())
                .amount(fee.getAmount())
                .dueDate(fee.getDueDate())
                .paidAmount(fee.getPaidAmount())
                .status(fee.getStatus())
                .build();
    }

    private PaymentDto mapToDto(Payment p) {
        return PaymentDto.builder()
                .id(p.getId())
                .feeId(p.getFee().getId())
                .feeCategoryName(p.getFee().getFeeCategory().getName())
                .studentId(p.getFee().getStudent().getId())
                .studentName(p.getFee().getStudent().getUser().getFirstName() + " " + p.getFee().getStudent().getUser().getLastName())
                .rollNumber(p.getFee().getStudent().getRollNumber())
                .amount(p.getAmount())
                .paymentDate(p.getPaymentDate())
                .transactionId(p.getTransactionId())
                .paymentMethod(p.getPaymentMethod())
                .status(p.getStatus())
                .build();
    }
}
