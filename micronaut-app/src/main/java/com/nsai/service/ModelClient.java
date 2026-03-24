package com.nsai.service;

import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;
import io.micronaut.http.annotation.Body;
import io.micronaut.http.annotation.Post;
import io.micronaut.http.client.annotation.Client;

@Client("${requests_urls.model}")
interface ModelClient {

    @Post("/predict")
    ModelResponse predict(@Body ModelRequest request);

}
