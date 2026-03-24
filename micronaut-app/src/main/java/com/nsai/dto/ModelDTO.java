package com.nsai.dto;

import java.time.LocalDateTime;

public record ModelDTO(
        Integer pregnancies,
        Double glucose,
        Double bloodPressure,
        Double skinThickness,
        Double insulin,
        Double bmi,
        Double diabetesPedigreeFunction,
        Integer age,
        Integer outcome,
        LocalDateTime time,
        String email,
        Double probability
) {
}
