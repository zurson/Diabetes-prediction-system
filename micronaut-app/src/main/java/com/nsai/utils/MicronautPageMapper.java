package com.nsai.utils;

import io.micronaut.data.model.Page;

public class MicronautPageMapper {

    public static <T> PageResponse<T> toPageResponse(Page<T> micronautPage) {
        return new PageResponse<>(
                micronautPage.getContent(),
                micronautPage.getPageNumber(),
                micronautPage.getSize(),
                micronautPage.getTotalSize(),
                micronautPage.getTotalPages()
        );
    }

}