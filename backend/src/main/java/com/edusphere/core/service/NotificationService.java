package com.edusphere.core.service;

import com.edusphere.application.dto.NotificationDto;
import java.util.List;

public interface NotificationService {
    NotificationDto sendNotification(NotificationDto dto);
    List<NotificationDto> getUserNotifications(Long userId);
    List<NotificationDto> getUnreadNotifications(Long userId);
    void markAsRead(Long notificationId);
}
