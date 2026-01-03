package com.example.demo.DTO.Train;

import java.util.List;

public class TrainMLRequestDto {

//    Filed:
       private List<List<Double>> data;

//constructors:
    public TrainMLRequestDto(){}

    public TrainMLRequestDto(List<List<Double>> data) {
        this.data = data;
    }

//methods:
    public List<List<Double>> getData() {
        return data;
    }

    public void setData(List<List<Double>> data) {
        this.data = data;
    }
}
