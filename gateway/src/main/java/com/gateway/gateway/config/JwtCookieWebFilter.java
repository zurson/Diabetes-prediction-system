package com.gateway.gateway.config;

import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;
import reactor.core.publisher.Mono;

@Component
public class JwtCookieWebFilter implements WebFilter {

    private final String cookieName = "accessToken"; // your cookie name

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        // Only add Authorization header if it's missing
        if (!exchange.getRequest().getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
            if (exchange.getRequest().getCookies().containsKey(cookieName)) {
                String token = exchange.getRequest().getCookies().getFirst(cookieName).getValue();
                var mutatedRequest = exchange.getRequest().mutate()
                        .header(HttpHeaders.AUTHORIZATION, "Bearer " + token)
                        .build();
                return chain.filter(exchange.mutate().request(mutatedRequest).build());
            }
        }
        return chain.filter(exchange);
    }
}
