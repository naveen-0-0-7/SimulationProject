package com.example.demo.Service;
import com.example.demo.DTO.*;
import com.example.demo.DTO.Flags.FileUploadFlag;
import com.example.demo.DTO.Flags.MLTrainedFlag;
import com.example.demo.DTO.Train.MLTrainingResponseDto;
import com.example.demo.DTO.Train.TrainMLRequestDto;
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
import java.rmi.ServerException;
import java.util.ArrayList;
import java.util.List;
import java.io.InputStream;
import java.security.SignatureException;
import java.util.Arrays;


@Service
public class Simulation_Service {

    private static final Logger logger =
            LoggerFactory.getLogger(Simulation_Service.class);

    private final WebClient webClient;
    private final ResourceLoader resourceLoader;

//    WebClient webClient = WebClient.create();
//    you can also create this like this

    DoubleArray doubleArray = new DoubleArray();

//    private static final String PYTHON_URL = "http://localhost:5000/predict";
//    private  static final String PYTHON_URL_BATCH="http://localhost:5000/predict/batch";
    private static final String PYTHON_URL_ML_Training = "http://localhost:5000/train";

    public Simulation_Service(WebClient webClient, ResourceLoader resourceLoader) {
        this.webClient = webClient;
        this.resourceLoader = resourceLoader;
    }



    public FileUploadFlag fileProcesser(MultipartFile file) throws Exception {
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
//            provokeMachineLearning(content);
          boolean flag=  fileContentDetection(content);

            if(!flag){
                throw  new Exception("File Content is not Correct");
            }
            return new FileUploadFlag("Completed", doubleArray.rows(), doubleArray.cols());
        }


    }

    public boolean fileContentDetection(String data) throws Exception {
        logger.info("CSV content length = {}", data.length());
        logger.info("CSV content preview = [{}]", data.substring(0, Math.min(200, data.length())));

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
            logger.info("Entire CSV dataset:" + "\n");

//            logger.info("For loop is provoked!! \n ");

            for (CSVRecord r : recordList) {

                if (r != recordList.get(0)) {
                    logger.info("\n");
                    String[] row = r.values();
                    logger.info("Row is Printed: \n ");
                    logger.info(Arrays.toString(row));
                    List<Double> arr = new ArrayList<>();
                    logger.info("Inner forLoop is provoked \n");
                    for (String value : row) {
//                    arr.add(Double.parseDouble(value));
                        try {
                            Double d = Double.parseDouble(value);
                            arr.add(d);
                        } catch (NumberFormatException e) {
                            throw new NumberFormatException("File Content is not a Valid one !!!");
                        }
                    }
//                    logger.info("Inner loop is stopped and now log the array to see it plz!!! \n");
                    doubleArray.setArray(arr);
                }
            }

        } catch (Exception e) {
            throw  new Exception("CSV parsing failed");
        }
//           loggers:
        logger.info("List of list having  doubles: \n");
        logger.info(doubleArray.print());

        return true;
    }

    public MLTrainedFlag TrainMl()throws Exception{
        boolean flag=helper();
        if(!flag){
            throw  new Exception("❌ Ml data has not been trained");
        }
        return new MLTrainedFlag("ML_Trained", doubleArray.rows(), doubleArray.cols());
    }

    public boolean helper() throws Exception{
        List<List<Double>> data =new ArrayList<>();
//        List<Double> results=new ArrayList<>();
//copy list
        try {
            for (int i = 0; i < doubleArray.size(); i++) {
                data.add(doubleArray.get(i));
            }
        } catch (Exception e) {
            throw new Exception("❌ NO input being given or the type of given List is not correct!!");
        }

//        calling python services

        try{
            logger.info("📡 Sending training data to ML Model");
            logger.info("➡️ Python URL: {}", PYTHON_URL_ML_Training);

            TrainMLRequestDto request=new TrainMLRequestDto(data);
            logger.info("Request being sent: {} \n", request);

            MLTrainingResponseDto response=webClient
                    .post()
                    .uri(PYTHON_URL_ML_Training)
                    .header("Content-Type","application/json")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(MLTrainingResponseDto.class)
                    .block();

            logger.info(" Model Trained ");
        } catch (Exception e) {
//            logger.error(" Error while communicating with ML service", e);
            throw new RuntimeException(" ML Server is either not Connected or Not Running !!");
        }
        logger.info("🏁 Training process completed successfully");
        return true;
    }

//    older legacy code
//    public PredictedValues runPrediction(MultipartFile file) throws Exception {
//
//        List<List<Double>> list = new ArrayList<>();//this is for transferring the double Array to this one for internal usage
//        List<Double> results = new ArrayList<>();
//        try {
//            for (int i = 0; i < doubleArray.size(); i++) {
//                list.add(doubleArray.get(i));
//            }
//        } catch (Exception e) {
//            throw new Exception("NO input being given or the type of given List is not correct!!");
//        }
////        checking:
//        logger.info(String.valueOf(list.stream().toList()));
//        logger.info("Python server is connecting  ");
//        try{
//            for (List<Double> innerList : list) {
//                PredictRequest request = new PredictRequest(innerList);
//                PredictResponse response = webClient
//                        .post()
//                        .uri(PYTHON_URL_BATCH)
//                        .bodyValue(request)
//                        .retrieve()
//                        .bodyToMono(PredictResponse.class)
//                        .block();
//
//                assert response != null;
//                logger.info("executed no error ");
//                results.add(response.getPredictionValue());
//            }
//        }catch (Exception e){
//            logger.info("Python server error issue");
//            throw new ServerException("ML Server is either not Connected or Not Running !!");
//        }
//        for(Double val:results){
//            logger.info(String.valueOf(val));
//        }
//        logger.info("returning the results");
//        return new PredictedValues(list,results);
//
//    }

}



