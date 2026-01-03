package com.example.demo.DTO.Train;

import java.util.Collection;
import java.util.List;

public class MLTrainingResponseDto {
//    FIELD:
    private List<Double> predictions;
//CONSTRUCTORS:

    public MLTrainingResponseDto(){}

    public MLTrainingResponseDto(List<Double> predictions) {
        this.predictions = predictions;
    }


//METHODS:

    public Collection<? extends Double> getPredictions() {
        return predictions;
    }

    public void setPredictions(List<Double> predictions) {
        this.predictions = predictions;
    }


}
