package com.nsai.controller;

import com.nsai.dto.ModelDTO;
import com.nsai.dto.StatsDTO;
import com.nsai.dto.UserDTO;
import com.nsai.service.AdminService;
import com.nsai.service.DiabetesService;
import com.nsai.utils.PageResponse;
import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Get;
import io.micronaut.http.annotation.QueryValue;
import lombok.RequiredArgsConstructor;

@Controller("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final DiabetesService diabetesService;

    @Get("/records")
    public PageResponse<ModelDTO> getAllRecords(
            @QueryValue(defaultValue = "0") int page,
            @QueryValue(defaultValue = "10") int size) {
        return diabetesService.getAllRecords(page, size);
    }

    @Get("/users")
    public PageResponse<UserDTO> getAllUsers(
            @QueryValue(defaultValue = "0") int page,
            @QueryValue(defaultValue = "10") int size) {
        return adminService.listUsers(page, size);
    }

    @Get("/findAccount")
    public PageResponse<UserDTO> getUsersAccounts(
            @QueryValue("value") String value,
            @QueryValue(defaultValue = "0") int page,
            @QueryValue(defaultValue = "10") int size) {
        return adminService.findUserAccounts(value, page, size);
    }

    @Get("/stats")
    public StatsDTO getStats() {
        return adminService.getStats();
    }

}
