package com.edusphere.application.service;

import com.edusphere.core.service.TokenBlacklistService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class TokenBlacklistServiceImpl implements TokenBlacklistService {

    private final RedisTemplate<String, Object> redisTemplate;
    private static final String BLACKLIST_PREFIX = "BLACKLIST:";

    @Override
    public void blacklistToken(String token, long expiryMs) {
        String key = BLACKLIST_PREFIX + token;
        if (expiryMs > 0) {
            redisTemplate.opsForValue().set(key, "true", expiryMs, TimeUnit.MILLISECONDS);
        }
    }

    @Override
    public boolean isBlacklisted(String token) {
        String key = BLACKLIST_PREFIX + token;
        return Boolean.TRUE.equals(redisTemplate.hasKey(key));
    }
}
