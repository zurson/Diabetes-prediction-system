package com.nsai.controller;

import com.nsai.dto.ModelDTO;
import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;
import com.nsai.service.DiabetesService;
import com.nsai.service.JwtService;
import com.nsai.utils.PageResponse;
import io.micronaut.http.HttpRequest;
import io.micronaut.http.annotation.*;
import lombok.RequiredArgsConstructor;

import javax.validation.Valid;

@Controller("/diabetes")
@RequiredArgsConstructor
public class DiabetesController {

    private final DiabetesService diabetesService;
    private final JwtService jwtService;

    @Get
    public PageResponse<ModelDTO> getByEmail(@QueryValue(defaultValue = "") String email,
                                             @QueryValue(defaultValue = "0") int page,
                                             @QueryValue(defaultValue = "10") int size,
                                             HttpRequest<?> request) {
        String extractedEmail = jwtService.isAdmin(request) && !email.isBlank() ? email : jwtService.extractEmail(request);
        return diabetesService.getUserRecords(extractedEmail, page, size);
    }

    @Post
    public ModelResponse predict(@Body @Valid ModelRequest modelRequest, HttpRequest<?> request) {
        String email = jwtService.extractEmail(request);
        return diabetesService.predict(modelRequest, email);
    }

}
