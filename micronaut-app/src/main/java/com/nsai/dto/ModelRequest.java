package com.nsai.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;

public record ModelRequest(
        @JsonProperty("Pregnancies")
        @NotNull(message = "Pregnancies cannot be null")
        @Min(value = 0, message = "Pregnancies must be >= 0")
        Integer pregnancies,

        @JsonProperty("Glucose")
        @NotNull(message = "Glucose cannot be null")
        @Positive(message = "Glucose must be greater than 0")
        Double glucose,

        @JsonProperty("BloodPressure")
        @NotNull(message = "BloodPressure cannot be null")
        @Min(value = 0, message = "BloodPressure must be >= 0")
        Double bloodPressure,

        @JsonProperty("SkinThickness")
        @NotNull(message = "SkinThickness cannot be null")
        @Min(value = 0, message = "SkinThickness must be >= 0")
        Double skinThickness,

        @JsonProperty("Insulin")
        @NotNull(message = "Insulin cannot be null")
        @Min(value = 0, message = "Insulin must be >= 0")
        Double insulin,

        @JsonProperty("BMI")
        @NotNull(message = "BMI cannot be null")
        @Positive(message = "BMI must be greater than 0")
        Double bmi,

        @JsonProperty("DiabetesPedigreeFunction")
        @NotNull(message = "DiabetesPedigreeFunction cannot be null")
        @Min(value = 0, message = "DiabetesPedigreeFunction must be >= 0")
        Double diabetesPedigreeFunction,

        @JsonProperty("Age")
        @NotNull(message = "Age cannot be null")
        @Min(value = 1, message = "Age must be greater than 0")
        @Max(value = 100, message = "Age must be less than or equal to 100")
        Integer age
) {
}

