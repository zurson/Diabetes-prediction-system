package com.nsai.service;

import com.nsai.dto.StatsDTO;
import com.nsai.dto.UserDTO;
import com.nsai.repository.DiabetesRepository;
import com.nsai.utils.PageResponse;
import jakarta.inject.Singleton;
import lombok.RequiredArgsConstructor;

@Singleton
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final DiabetesRepository repository;
    private final UserDataService userDataService;

    @Override
    public PageResponse<UserDTO> listUsers(int page, int size) {
        return userDataService.fetchUsers(page, size);
    }

    @Override
    public PageResponse<UserDTO> findUserAccounts(String value, int page, int size) {
        return userDataService.findUsersAccounts(value, page, size);
    }

    @Override
    public StatsDTO getStats() {
        Long records = repository.count();
        Long diabetic = repository.countDiabetic();
        Long healthy = repository.countHealthy();

        return new StatsDTO(records, diabetic, healthy);
    }

}
