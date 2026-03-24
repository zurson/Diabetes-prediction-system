package com.nsai.dto;

import java.util.List;

public record ModelResponse(
        Integer prediction,
        List<Double> probability
) {
}
