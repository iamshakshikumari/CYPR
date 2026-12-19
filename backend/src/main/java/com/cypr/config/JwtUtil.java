package com.cypr.config;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.SecureRandom;
import java.util.Base64;
import java.util.Date;

@Component
public class JwtUtil {

    private static final Logger log = LoggerFactory.getLogger(JwtUtil.class);

    @Value("${cypr.jwt.secret:}")
    private String secret;

    @Value("${cypr.jwt.expiration-hours:24}")
    private int expirationHours;

    @PostConstruct
    public void initSecret() {
        if (secret == null || secret.isBlank()) {
            byte[] keyBytes = new byte[32];
            new SecureRandom().nextBytes(keyBytes);
            this.secret = Base64.getEncoder().encodeToString(keyBytes);
            log.warn("CYPR_JWT_SECRET is not set. Generated an ephemeral 256-bit key in memory for this session. " +
                    "Set CYPR_JWT_SECRET in .env to persist tokens across container restarts.");
        } else if (secret.length() < 32) {
            throw new IllegalStateException("CYPR_JWT_SECRET must be at least 32 characters long.");
        }
    }

    public String generateToken(Long userId, String email) {
        return createToken(userId, email, expirationHours * 3600 * 1000L);
    }

    public String generateRefreshToken(Long userId, String email) {
        return createToken(userId, email, expirationHours * 3600 * 1000L * 24);
    }

    private String createToken(Long userId, String email, long expirationMillis) {
        Algorithm algorithm = Algorithm.HMAC256(secret);
        return JWT.create()
                .withSubject(email)
                .withClaim("userId", userId)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + expirationMillis))
                .sign(algorithm);
    }

    public String extractEmail(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            JWTVerifier verifier = JWT.require(algorithm).build();
            DecodedJWT jwt = verifier.verify(token);
            return jwt.getSubject();
        } catch (Exception e) {
            return null;
        }
    }

    public Long extractUserId(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            JWTVerifier verifier = JWT.require(algorithm).build();
            DecodedJWT jwt = verifier.verify(token);
            return jwt.getClaim("userId").asLong();
        } catch (Exception e) {
            return null;
        }
    }

    public boolean isTokenValid(String token) {
        return extractEmail(token) != null;
    }
}
