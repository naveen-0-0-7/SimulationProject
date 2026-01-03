package com.example.demo.DTO;

import java.util.Collections;
import java.util.List;

public class PredictRequest {

    //FIELD:
    private List<List<Double>> featuresArray;


//METHODS:

    public PredictRequest(List<List<Double>> featuresArray) {
        this.featuresArray = featuresArray;
    }

    public List<List<Double>> getFeaturesArray() {
        return featuresArray;
    }

    public void setFeaturesArray(List<List<Double>> featuresArray) {
        this.featuresArray = featuresArray;
    }
}
