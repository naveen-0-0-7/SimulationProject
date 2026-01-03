package com.example.demo.DTO.Flags;

public class FileUploadFlag {

    private String status;
    private int row;
    private int col;

    public FileUploadFlag(String status, int row, int col) {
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

    public int getRow() {
        return row;
    }

    public void setRow(int row) {
        this.row = row;
    }

    public int getCol() {
        return col;
    }

    public void setCol(int col) {
        this.col = col;
    }
}
