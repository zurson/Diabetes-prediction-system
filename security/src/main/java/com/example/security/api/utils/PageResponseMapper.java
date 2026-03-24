package com.example.security.api.utils;


import org.springframework.data.domain.Page;

public class PageResponseMapper {

    public static <T> PageResponse<T> fromSpring(Page<T> springPage) {
        return new PageResponse<>(
                springPage.getContent(),
                springPage.getNumber(),
                springPage.getSize(),
                springPage.getTotalElements(),
                springPage.getTotalPages()
        );
    }
}
