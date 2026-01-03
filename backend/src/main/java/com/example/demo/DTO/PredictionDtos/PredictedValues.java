package com.example.demo.DTO.PredictionDtos;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class PredictedValues {
//    this is sent back as an json to frontend after batch prediction

    private List<List<Double>> input =new ArrayList<>();
    private List<Double> predictedOutput=new ArrayList<>();
    private List<String> header=new ArrayList<>();





    public PredictedValues(List<List<Double>> input, List<Double> predictedOutput) {
        this.input = input;
        this.predictedOutput = predictedOutput;
    }

    public List<Double> getPredictedOutput() {
        return predictedOutput;
    }

    public void setPredictedOutput(List<Double> predictedOutput) {
        this.predictedOutput = predictedOutput;
    }

    public List<List<Double>> getInput() {
        return input;
    }

    public void setInput(List<List<Double>> input) {
        this.input = input;
    }

    public List<String> getHeader() {
        return header;
    }

    public void setHeader(List<String> header) {
        this.header = header;
    }
}
