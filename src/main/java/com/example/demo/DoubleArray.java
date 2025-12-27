package com.example.demo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;
import java.util.ArrayList;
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

    public List<Double> get(int index){
        for (int i = 0; i < array.size(); i++) {
            if(i==index){
                return array.get(index);
            }
        }
        return null;
    }

    public List<Double> obtain(int index){
        for (int i = 0; i < array.size(); i++) {
            if(i==index){
                return array.get(index);
            }
        }
        return null;
    }
}
