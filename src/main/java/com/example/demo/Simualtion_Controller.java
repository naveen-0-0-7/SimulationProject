package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
@RestController
@RequestMapping("/")
public class Simualtion_Controller {

    private final Simulation_Service simulationService;

    public Simualtion_Controller(Simulation_Service simulationService) {
        this.simulationService = simulationService;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadCsv(
            @RequestParam("file") MultipartFile file
    ) throws Exception {

        simulationService.fileProcesser(file);
        return ResponseEntity.ok("Successful !!!");
    }
}
