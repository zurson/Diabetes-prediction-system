package com.nsai.service;

import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;

public interface ModelService {

    ModelResponse predict(ModelRequest modelRequest);

}
