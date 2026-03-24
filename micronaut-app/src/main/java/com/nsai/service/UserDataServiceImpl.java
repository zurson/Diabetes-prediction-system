package com.nsai.service;

import com.nsai.dto.UserDTO;
import com.nsai.utils.PageResponse;
import jakarta.inject.Singleton;
import lombok.RequiredArgsConstructor;

@Singleton
@RequiredArgsConstructor
public class UserDataServiceImpl implements UserDataService {

    private final UserDataClient userDataClient;

    @Override
    public PageResponse<UserDTO> fetchUsers(int page, int size) {
        return userDataClient.getUsers(page, size);
    }

    @Override
    public PageResponse<UserDTO> findUsersAccounts(String emailPart, int page, int size) {
        return userDataClient.findUserAccount(emailPart, page, size);
    }
}
