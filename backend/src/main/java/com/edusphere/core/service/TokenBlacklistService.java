package com.edusphere.core.service;

public interface TokenBlacklistService {
    void blacklistToken(String token, long expiryMs);
    boolean isBlacklisted(String token);
}
