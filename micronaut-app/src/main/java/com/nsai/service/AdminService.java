package com.nsai.service;

import com.nsai.dto.StatsDTO;
import com.nsai.dto.UserDTO;
import com.nsai.utils.PageResponse;

public interface AdminService {

    PageResponse<UserDTO> listUsers(int page, int size);

    PageResponse<UserDTO> findUserAccounts(String value, int page, int size);

    StatsDTO getStats();

}
