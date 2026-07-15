package com.edusphere.application.service;

import com.edusphere.application.dto.NotificationDto;
import com.edusphere.core.domain.Notification;
import com.edusphere.core.domain.User;
import com.edusphere.core.repository.NotificationRepository;
import com.edusphere.core.repository.UserRepository;
import com.edusphere.core.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public NotificationDto sendNotification(NotificationDto dto) {
        User recipient = userRepository.findById(dto.getRecipientId())
                .orElseThrow(() -> new IllegalArgumentException("Recipient not found"));
        User sender = dto.getSenderId() != null ? userRepository.findById(dto.getSenderId()).orElse(null) : null;

        Notification notification = Notification.builder()
                .recipient(recipient)
                .sender(sender)
                .title(dto.getTitle())
                .message(dto.getMessage())
                .type(dto.getType())
                .isRead(false)
                .build();

        Notification saved = notificationRepository.save(notification);

        // Trigger SMS/Email Mock integration
        if ("EMAIL".equalsIgnoreCase(dto.getType())) {
            log.info("[SMTP MOCK] Sending Email to: {}. Subject: {}. Body: {}", recipient.getEmail(), dto.getTitle(), dto.getMessage());
        } else if ("SMS".equalsIgnoreCase(dto.getType())) {
            log.info("[SMS MOCK] Sending SMS to: {}. Body: {}", recipient.getPhone(), dto.getMessage());
        }

        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationDto> getUserNotifications(Long userId) {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationDto> getUnreadNotifications(Long userId) {
        return notificationRepository.findByRecipientIdAndIsReadFalseOrderByCreatedAtDesc(userId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        notification.setIsRead(true);
        notificationRepository.save(notification);
    }

    private NotificationDto mapToDto(Notification n) {
        return NotificationDto.builder()
                .id(n.getId())
                .senderId(n.getSender() != null ? n.getSender().getId() : null)
                .senderName(n.getSender() != null ? n.getSender().getFirstName() + " " + n.getSender().getLastName() : "System")
                .recipientId(n.getRecipient().getId())
                .recipientName(n.getRecipient().getFirstName() + " " + n.getRecipient().getLastName())
                .title(n.getTitle())
                .message(n.getMessage())
                .type(n.getType())
                .isRead(n.getIsRead())
                .createdAt(n.getCreatedAt())
                .build();
    }
}
