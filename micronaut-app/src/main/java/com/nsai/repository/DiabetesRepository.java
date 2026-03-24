package com.nsai.repository;

import com.nsai.domain.DiabetesRecord;
import io.micronaut.data.annotation.Query;
import io.micronaut.data.annotation.Repository;
import io.micronaut.data.model.Page;
import io.micronaut.data.model.Pageable;
import io.micronaut.data.repository.PageableRepository;

@Repository
public interface DiabetesRepository extends PageableRepository<DiabetesRecord, Long> {

    Page<DiabetesRecord> findByEmail(String email, Pageable pageable);

    @Query("SELECT COUNT(d) FROM DiabetesRecord d WHERE d.outcome = 1")
    Long countDiabetic();

    @Query("SELECT COUNT(d) FROM DiabetesRecord d WHERE d.outcome = 0")
    Long countHealthy();

}