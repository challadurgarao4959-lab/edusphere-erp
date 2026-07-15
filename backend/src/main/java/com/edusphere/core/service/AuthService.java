package com.edusphere.core.service;

import com.edusphere.application.dto.*;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    UserResponse register(RegisterRequest request);
    AuthResponse refreshAccessToken(String refreshTokenStr);
    void forgotPassword(ForgotPasswordRequest request);
    boolean verifyForgotPasswordOtp(OtpVerificationRequest request);
    void resetPassword(ResetPasswordRequest request);
    void logout(String token);
}
