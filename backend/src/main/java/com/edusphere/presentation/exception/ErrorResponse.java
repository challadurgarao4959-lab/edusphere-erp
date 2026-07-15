package com.edusphere.presentation.exception;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.ZonedDateTime;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ErrorResponse {
    private int status;
    private String message;
    @Builder.Default
    private ZonedDateTime timestamp = ZonedDateTime.now();
    private Map<String, String> errors; // For field-level validation errors
}
