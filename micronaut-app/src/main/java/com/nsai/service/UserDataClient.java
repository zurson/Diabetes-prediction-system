package com.nsai.service;

import com.nsai.dto.UserDTO;
import com.nsai.utils.PageResponse;
import io.micronaut.http.annotation.Get;
import io.micronaut.http.annotation.QueryValue;
import io.micronaut.http.client.annotation.Client;

@Client("${requests_urls.user_data}/data")
public interface UserDataClient {

    @Get("/users")
    PageResponse<UserDTO> getUsers(@QueryValue int page, @QueryValue int size);

    @Get("/findAccount")
    PageResponse<UserDTO> findUserAccount(@QueryValue String value, @QueryValue int page, @QueryValue int size);

}
