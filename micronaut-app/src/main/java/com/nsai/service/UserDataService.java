package com.nsai.service;

import com.nsai.dto.UserDTO;
import com.nsai.utils.PageResponse;

public interface UserDataService {

    PageResponse<UserDTO> fetchUsers(int page, int size);

    PageResponse<UserDTO> findUsersAccounts(String emailPart, int page, int size);

}
