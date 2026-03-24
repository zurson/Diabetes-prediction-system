package com.example.security.auth;

import org.springframework.http.ResponseCookie;

public record AuthCookies(ResponseCookie refreshCookie, ResponseCookie accessCookie) {
}
