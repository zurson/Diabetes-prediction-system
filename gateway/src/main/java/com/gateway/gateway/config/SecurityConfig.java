package com.gateway.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.SecurityWebFiltersOrder;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.ReactiveJwtAuthenticationConverter;
import org.springframework.security.web.server.SecurityWebFilterChain;
import reactor.core.publisher.Flux;

import java.util.List;

@EnableWebFluxSecurity
@Configuration
public class SecurityConfig {

    private final JwtCookieWebFilter jwtCookieWebFilter;

    public SecurityConfig(JwtCookieWebFilter jwtCookieWebFilter) {
        this.jwtCookieWebFilter = jwtCookieWebFilter;
    }

    @Bean
    public SecurityWebFilterChain springSecurityFilterChain(ServerHttpSecurity http) {
        return http
                .csrf(ServerHttpSecurity.CsrfSpec::disable)
                .authorizeExchange(exchanges -> exchanges
                        .pathMatchers(HttpMethod.OPTIONS).permitAll()
                        .pathMatchers("/auth/**", "/.well-known/**").permitAll()
                        .pathMatchers("/security/demo/user").hasRole("USER")

                        .pathMatchers("/diabetes/**").hasAnyRole("USER", "ADMIN")
                        .pathMatchers("/admin/**").hasRole("ADMIN")

                        .anyExchange().authenticated())
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter())))
                .addFilterAt(jwtCookieWebFilter, SecurityWebFiltersOrder.AUTHENTICATION)
                .exceptionHandling(ex -> ex.authenticationEntryPoint((exchange, ex2) -> {
                    // silences browser errors when the user's not logged in
                    exchange.getResponse().getHeaders().add("Access-Control-Allow-Origin", "http://localhost:4173");
                    exchange.getResponse().getHeaders().add("Access-Control-Allow-Credentials", "true");
                    exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
                    return exchange.getResponse().setComplete();
                }))
                .build();
    }

    private ReactiveJwtAuthenticationConverter jwtAuthenticationConverter() {
        ReactiveJwtAuthenticationConverter converter = new ReactiveJwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(this::extractAuthorities);
        return converter;
    }

    private Flux<GrantedAuthority> extractAuthorities(Jwt token) {
        List<String> roles = token.getClaimAsStringList("roles");
        if (roles == null || roles.isEmpty()) return Flux.empty();

        System.out.println(roles.stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                .toList());

        return Flux.fromIterable(roles.stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                .toList()
        );
    }
}
