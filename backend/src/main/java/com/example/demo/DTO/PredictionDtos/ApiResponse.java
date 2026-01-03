package com.example.demo.DTO.PredictionDtos;

import java.util.List;

public class ApiResponse {

//    FIELD;
//    private String tag;
    private List<Double> predictions;

//    METHODS :
    public ApiResponse(){}

    public ApiResponse(List<Double> predictions) {
        this.predictions = predictions;
    }

    public List<Double> getPredictions() {
        return predictions;
    }

    public void setPredictions(List<Double> predictions) {
        this.predictions = predictions;
    }
}
