package com.example.volleyapp.repository;


import com.fasterxml.jackson.databind.deser.DataFormatReaders;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MatchRepository extends JpaRepository<DataFormatReaders.Match, Long> {

}
