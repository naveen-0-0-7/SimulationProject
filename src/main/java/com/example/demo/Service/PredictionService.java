package com.example.demo.Service;

import com.example.demo.DTO.PredictRequest;
import com.example.demo.DTO.PredictionDtos.ApiResponse;
import com.example.demo.DTO.PredictionDtos.PredictedValues;
import com.example.demo.model.DoubleArray;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.apache.tika.Tika;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.client.WebClient;

import java.io.InputStream;
import java.rmi.ServerException;
import java.security.SignatureException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class PredictionService {
    private static final String PYTHON_URL_BATCH = "http://localhost:5000/predict/batch";
    private final WebClient webClient;
    private final ResourceLoader resourceLoader;

    private static final Logger logger =
            LoggerFactory.getLogger(PredictionService.class);

    public PredictionService(WebClient webClient, ResourceLoader resourceLoader) {
        this.webClient = webClient;
        this.resourceLoader = resourceLoader;
    }

    DoubleArray predictionDA = new DoubleArray();

    List<String> TableHeader =new ArrayList<>();
    public PredictedValues PredictionFileProcessor(MultipartFile file) throws Exception {
        Tika tika = new Tika();
        logger.info("Original filename: {}", file.getOriginalFilename());
//        logger.info("File size (bytes): {}", file.getSize());

        try (InputStream stream = file.getInputStream()) {

            String content = new String(file.getBytes());

            String mime = tika.detect(stream);
            logger.info("Detected MIME type: {}", mime);

            if (!(mime.startsWith("text") || mime.equals("application/octet-stream"))) {
                throw new SignatureException("File Type inCorrect==>");
            }
            // IMPORTANT: pass content forward
            logger.info("Calling provokeMachineLearning()");

            boolean flag = PredictionfileContentDetection(content);

            if (!flag) {
                throw new Exception("File Content is not Correct");
            }
            return runPrediction();
        }


    }


    public boolean PredictionfileContentDetection(String data) throws Exception {
//        logger.info("CSV content length = {}", data.length());
//        logger.info("CSV content preview = [{}]", data.substring(0, Math.min(200, data.length())));

        try (CSVParser parser = CSVParser.parse(data, CSVFormat.DEFAULT)) {
            //List:
            List<CSVRecord> recordList = parser.getRecords();
//            //length of first row
            int RecordSize = recordList.get(0).size();
//            logger.info("Size of the Record {}", String.valueOf(RecordSize));

            if ((RecordSize != recordList.get(1).size())
                    || recordList.size() < 1) {
                logger.info("THIS IS NOT SUITABLE SIZE OF THESE TWO ARE : 1) {}  2) {}", RecordSize, recordList.get(1).size());
            }
//            logger.info("Entire CSV dataset:" + "\n");
            logger.info("Headers :  \n ");

            logger.info(Arrays.toString(recordList.get(0).values()));
            TableHeader.add(Arrays.toString(recordList.get(0).values()));
            for (CSVRecord r : recordList) {
                if (r != recordList.get(0)) {
                    logger.info("\n");
                    String[] row = r.values();
//                    logger.info("Row is Printed: \n ");
//                    logger.info(Arrays.toString(row));
                    List<Double> arr = new ArrayList<>();
                    logger.info("Inner forLoop is provoked \n");
                    for (int i=0;i<row.length -1;i++) {
//                    arr.add(Double.parseDouble(value));
                        logger.info(String.valueOf(row[i]),"\t");
                        try {
                            Double d = Double.parseDouble(row[i]);
                            arr.add(d);
                        } catch (NumberFormatException e) {
                            throw new NumberFormatException("File Content is not a Valid one !!!");
                        }
                    }
//                    logger.info("Inner loop is stopped and now log the array to see it plz!!! \n");
                    predictionDA.setArray(arr);
                }
            }
        }
        return true;
    }


    public PredictedValues runPrediction() throws Exception {
        List<List<Double>> results=new ArrayList<>();
        List<List<Double>> list = new ArrayList<>();
        try {
            for (int i = 0; i < predictionDA.size(); i++) {
                list.add(predictionDA.get(i));
            }
        } catch (Exception e) {
            throw new Exception("NO input being given or the type of given List is not correct!!");
        }
//        checking:
        logger.info(String.valueOf(list.stream().toList()));
        logger.info("Python server is connecting  ");
        try{
//            for (List<Double> innerList : list) {
//                PredictRequest request = new PredictRequest(list);
                ApiResponse response = webClient
                        .post()
                        .uri(PYTHON_URL_BATCH)
                        .bodyValue(new PredictRequest(list))
                        .retrieve()
                        .bodyToMono(ApiResponse.class)
                        .block();

                assert response != null;
                logger.info("executed no error \n");
            logger.info(String.valueOf(response));
                results.add(response.getPredictions());
//            }
        }catch (Exception e){
            logger.info("Python server error issue");
            throw new ServerException("ML Server is either not Connected or Not Running !!");
        }
        logger.info("Printing the results");
        for (List<Double> result : results) {
            logger.info(String.valueOf(result));
        }
//        logger.info(String.valueOf("Predicted output: "+ results.get(0)));
        PredictedValues predictedValues=new PredictedValues(list,results.get(0));
        predictedValues.setHeader(TableHeader);
        return predictedValues;

    }

}