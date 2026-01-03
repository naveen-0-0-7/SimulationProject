package com.example.demo.model;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.ArrayList;
@Component
public class DoubleArray {
    private   List<List<Double>> array=new ArrayList<>();

    private  final static Logger log= LoggerFactory.getLogger(DoubleArray.class);
    public DoubleArray() {
    }

    public void setArray(List<Double> value) {
        array.add(value);
    }


    public String print() {
       for (List<Double> d:array){
            log.info(d.toString());
       }
        return null;
    }

    public int rows(){
        return size();
    }

    public int cols(){
        if (array.isEmpty()) {
            return 0;
        }
        return array.get(1).size();
    }
    public List<Double> get(int index){
        for (int i = 0; i < array.size(); i++) {
            if(i==index){
                return array.get(index);
            }
        }
        return null;
    }

    public Integer size(){
       return array.size();
    }
}
