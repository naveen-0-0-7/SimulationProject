package com.example.demo.controller;

import com.example.demo.DTO.Flags.FileUploadFlag;
import com.example.demo.DTO.Flags.MLTrainedFlag;
import com.example.demo.DTO.PredictionDtos.PredictedValues;
import com.example.demo.Service.PredictionService;
import com.example.demo.Service.Simulation_Service;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/")
public class Simualtion_Controller {

    private final Simulation_Service simulationService;
    private final PredictionService predictionService;
    public Simualtion_Controller(Simulation_Service simulationService, PredictionService predictionService) {
        this.simulationService = simulationService;
        this.predictionService = predictionService;
    }

//    (1) Upload file
//    returns :{
//    uploaded,row,col
//    }
    @PostMapping("/upload")
    public ResponseEntity<FileUploadFlag> uploadCsv(
            @RequestParam("file") MultipartFile file
    ) throws Exception {
        return ResponseEntity.ok(simulationService.fileProcesser(file));
    }

//    (2) Trian ML
    @PostMapping("/train")
    public ResponseEntity<MLTrainedFlag> Train() throws Exception {
        return ResponseEntity.ok(simulationService.TrainMl());
    }

//    (3) Get what you wanted from ML
    @PostMapping("/predict")
    public ResponseEntity<PredictedValues> predict(
            @RequestParam("file") MultipartFile file
    ) throws Exception {
        System.out.println("API HIT");
        return ResponseEntity.ok(predictionService.PredictionFileProcessor(file));
    }
}
