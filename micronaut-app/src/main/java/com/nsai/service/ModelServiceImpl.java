package com.nsai.service;

import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;
import jakarta.inject.Singleton;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Singleton
public class ModelServiceImpl implements ModelService {

    private final ModelClient modelClient;

    @Override
    public ModelResponse predict(ModelRequest modelRequest) {
        return modelClient.predict(modelRequest);
    }

}

