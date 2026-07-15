package com.edusphere.infrastructure.scheduler;

import com.edusphere.application.dto.NotificationDto;
import com.edusphere.core.domain.Exam;
import com.edusphere.core.domain.Fee;
import com.edusphere.core.domain.Student;
import com.edusphere.core.repository.ExamRepository;
import com.edusphere.core.repository.FeeRepository;
import com.edusphere.core.repository.StudentRepository;
import com.edusphere.core.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.ZonedDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class EduSphereScheduler {

    private final FeeRepository feeRepository;
    private final ExamRepository examRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    /**
     * Daily Fee Reminder Emails at 9:00 AM
     * Cron format: "second minute hour day-of-month month day-of-week"
     */
    @Scheduled(cron = "0 0 9 * * ?")
    public void runFeeReminderEmails() {
        log.info("[Scheduler] Starting automated fee reminder notifications...");
        List<Fee> unpaidFees = feeRepository.findByStatus("UNPAID");
        LocalDate today = LocalDate.now();

        for (Fee fee : unpaidFees) {
            long daysRemaining = ChronoUnit.DAYS.between(today, fee.getDueDate());
            if (daysRemaining >= 0 && daysRemaining <= 3) {
                String msg = String.format("Dear Student, your outstanding balance of $%s for %s is due on %s. Please pay on time to avoid late fees.", 
                        fee.getAmount().subtract(fee.getPaidAmount()), 
                        fee.getFeeCategory().getName(), 
                        fee.getDueDate());

                NotificationDto notification = NotificationDto.builder()
                        .recipientId(fee.getStudent().getUser().getId())
                        .title("Urgent: Fee Payment Reminder")
                        .message(msg)
                        .type("EMAIL")
                        .build();

                try {
                    notificationService.sendNotification(notification);
                } catch (Exception ex) {
                    log.error("Failed to send fee reminder to student ID {}", fee.getStudent().getId(), ex);
                }
            }
        }
        log.info("[Scheduler] Fee reminder job completed.");
    }

    /**
     * Exam alerts: Daily check at 6:00 PM for tomorrow's examinations
     */
    @Scheduled(cron = "0 0 18 * * ?")
    public void runExamAlerts() {
        log.info("[Scheduler] Starting tomorrow's exam notifications...");
        List<Exam> exams = examRepository.findAll();
        LocalDate tomorrow = LocalDate.now().plusDays(1);

        for (Exam exam : exams) {
            LocalDate examDate = exam.getExamDate().toLocalDate();
            if (examDate.equals(tomorrow)) {
                // Fetch students enrolled in the subject's department or branch
                List<Student> students = studentRepository.findAll(); // Simplified; filter by branch/subject in production

                for (Student student : students) {
                    String msg = String.format("Dear %s, you have an upcoming %s exam for '%s' scheduled tomorrow, %s. Best of luck!", 
                            student.getUser().getFirstName(),
                            exam.getType(),
                            exam.getSubject().getName(),
                            examDate);

                    NotificationDto alert = NotificationDto.builder()
                            .recipientId(student.getUser().getId())
                            .title("Upcoming Exam Notice")
                            .message(msg)
                            .type("IN_APP")
                            .build();

                    try {
                        notificationService.sendNotification(alert);
                    } catch (Exception ex) {
                        log.error("Failed to dispatch exam notice to student ID {}", student.getId(), ex);
                    }
                }
            }
        }
        log.info("[Scheduler] Tomorrow's exam notification job completed.");
    }
}
