package com.example.demo.DTO.Flags;



public class MLTrainedFlag {

    private String status;
    private Integer row;
    private Integer col;


    public MLTrainedFlag(String status, Integer row, Integer col) {
        this.status = status;
        this.row = row;
        this.col = col;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getRow() {
        return row;
    }

    public void setRow(Integer row) {
        this.row = row;
    }

    public Integer getCol() {
        return col;
    }

    public void setCol(Integer col) {
        this.col = col;
    }
}
