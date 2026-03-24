package com.nsai.domain;

import lombok.Data;

import javax.persistence.*;
import java.time.LocalDateTime;

@Table(name = "diabetes_record")
@Entity
@Data
public class DiabetesRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private Integer pregnancies;
    private Double glucose;
    private Double bloodPressure;
    private Double skinThickness;
    private Double insulin;
    private Double bmi;
    private Double diabetesPedigreeFunction;
    private Integer age;
    private Integer outcome;
    private LocalDateTime time;
    private Double probability;

}
