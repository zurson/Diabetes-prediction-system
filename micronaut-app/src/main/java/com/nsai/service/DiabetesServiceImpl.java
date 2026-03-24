package com.nsai.service;

import com.nsai.domain.DiabetesRecord;
import com.nsai.dto.ModelDTO;
import com.nsai.dto.ModelRequest;
import com.nsai.dto.ModelResponse;
import com.nsai.repository.DiabetesRepository;
import com.nsai.utils.MicronautPageMapper;
import com.nsai.utils.PageResponse;
import io.micronaut.data.model.Page;
import io.micronaut.data.model.Pageable;
import io.micronaut.data.model.Sort;
import jakarta.inject.Singleton;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@RequiredArgsConstructor
@Singleton
public class DiabetesServiceImpl implements DiabetesService {

    private final DiabetesRepository repository;
    private final ModelService modelService;

    @Override
    public PageResponse<ModelDTO> getAllRecords(int page, int size) {
        Pageable pageable = getPageableDiabetesRecord(page, size);
        Page<DiabetesRecord> recordsPage = repository.findAll(pageable);
        return MicronautPageMapper.toPageResponse(recordsPage.map(this::diabetesRecordToModelDTO));
    }

    @Override
    public ModelResponse predict(ModelRequest modelRequest, String email) {
        ModelResponse response = modelService.predict(modelRequest);
        createRecord(modelRequest, response, email);

        return response;
    }


    private void createRecord(ModelRequest modelRequest, ModelResponse response, String email) {
        DiabetesRecord record = new DiabetesRecord();
        record.setEmail(email);
        record.setPregnancies(modelRequest.pregnancies());
        record.setGlucose(modelRequest.glucose());
        record.setBloodPressure(modelRequest.bloodPressure());
        record.setSkinThickness(modelRequest.skinThickness());
        record.setInsulin(modelRequest.insulin());
        record.setBmi(modelRequest.bmi());
        record.setDiabetesPedigreeFunction(modelRequest.diabetesPedigreeFunction());
        record.setAge(modelRequest.age());
        record.setOutcome(response.prediction());
        record.setTime(LocalDateTime.now());
        record.setProbability(response.probability().get(1));

        repository.save(record);
    }

    @Override
    public PageResponse<ModelDTO> getUserRecords(String email, int page, int size) {
        Pageable pageable = getPageableDiabetesRecord(page, size);
        return MicronautPageMapper.toPageResponse(repository.findByEmail(email, pageable).map(this::diabetesRecordToModelDTO));
    }

    private static Pageable getPageableDiabetesRecord(int page, int size) {
        return Pageable.from(page, size, Sort.of(Sort.Order.desc("time")));
    }


    private ModelDTO diabetesRecordToModelDTO(DiabetesRecord diabetesRecord) {
        return new ModelDTO(
                diabetesRecord.getPregnancies(),
                diabetesRecord.getGlucose(),
                diabetesRecord.getBloodPressure(),
                diabetesRecord.getSkinThickness(),
                diabetesRecord.getInsulin(),
                diabetesRecord.getBmi(),
                diabetesRecord.getDiabetesPedigreeFunction(),
                diabetesRecord.getAge(),
                diabetesRecord.getOutcome(),
                diabetesRecord.getTime(),
                diabetesRecord.getEmail(),
                diabetesRecord.getProbability()
        );
    }

}
