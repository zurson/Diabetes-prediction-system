package com.nsai.service;

import com.nsai.dto.ModelDTO;
import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;
import com.nsai.utils.PageResponse;
import io.micronaut.data.model.Page;

import java.util.List;

public interface DiabetesService {

    PageResponse<ModelDTO> getAllRecords(int page, int size);

    ModelResponse predict(ModelRequest modelRequest, String email);

    PageResponse<ModelDTO> getUserRecords(String email, int page, int size);
}