package com.example.security.api;

import com.example.security.api.utils.PageResponse;

public interface DataService {

    PageResponse<UserDTO> listUsers(int page, int size);

    PageResponse<UserDTO> findUsers(String value, int page, int size);

}
