package com.example.demo;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.apache.tika.Tika;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.ArrayList;
import java.util.List;
import java.io.InputStream;
import java.security.SignatureException;
import java.util.Arrays;



@Service
public class Simulation_Service {

    private static final Logger logger =
            LoggerFactory.getLogger(Simulation_Service.class);

    public void fileProcesser(MultipartFile file) throws Exception {
        Tika tika = new Tika();
        logger.info("Original filename: {}", file.getOriginalFilename());
        logger.info("File size (bytes): {}", file.getSize());

        try (InputStream stream = file.getInputStream()) {

            String content = new String(file.getBytes());

            String mime = tika.detect(stream);
            logger.info("Detected MIME type: {}", mime);

            if(!(mime.startsWith("text") || mime.equals("application/octet-stream"))){
                throw new SignatureException("File Type inCorrect==>");
            }


            // IMPORTANT: pass content forward
            logger.info("Calling provokeMachineLearning()");

//            provokeMachineLearning(content);
            fileContentDetection(content);
        }
    }

    public void fileContentDetection(String data) throws Exception {


//        this is the array that we are going to send to the ML model
        DoubleArray doubleArray=new DoubleArray();

//        logger.info("CSV content length = {}", data.length());
//        logger.info("CSV content preview = [{}]", data.substring(0, Math.min(200, data.length())));


         try (CSVParser parser = CSVParser.parse(data, CSVFormat.DEFAULT)) {

             //List:
            List<CSVRecord> recordList=parser.getRecords();
             //length of first row
            int RecordSize= recordList.get(0).size();
            logger.info("Size of the Record {}",String.valueOf(RecordSize));

            if((RecordSize!=recordList.get(1).size())
                    || recordList.size()<1) {
                logger.info("THIS IS NOT SUITABLE SIZE OF THESE TWO ARE : 1) {}  2) {}", RecordSize, recordList.get(1).size());
            }

//            for()

            logger.info("Entire CSV dataset:"+"\n");


            logger.info("For loop is provoked!! \n ");


             for(CSVRecord r: recordList){
                if(r!=recordList.get(0)){
                logger.info("\n");
                String[] row=r.values();
                logger.info("Row is Printed: \n ");
                logger.info(Arrays.toString(row));
                List<Double> arr=new ArrayList<>();
                logger.info("Inner forLoop is provoked \n");
                for(String value: row) {
//                    arr.add(Double.parseDouble(value));
                   try{
                       Double d=Double.parseDouble(value);
                       arr.add(d);
                   }catch (NumberFormatException e){
                       throw new NumberFormatException("File Content is not a Valid one !!!");
                   }
                }

                logger.info("Inner loop is stopped and now log the array to see it plz!!! \n");

                doubleArray.setArray(arr);
                }

            }

//           loggers:
            logger.info("List of doubles");
            logger.info(doubleArray.print());



        } catch (Exception e) {
            logger.error("CSV parsing failed", e);
        }
    }

    public void provokeMachineLearning()throws Exception{

    }
}
