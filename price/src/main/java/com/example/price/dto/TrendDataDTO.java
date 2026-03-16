package com.example.price.dto;

public class TrendDataDTO {
    private String[] dates;
    private Double[] prices;
    private Double minPrice;
    private Double maxPrice;
    private Double avgPrice;

    public TrendDataDTO() {
    }

    public TrendDataDTO(String[] dates, Double[] prices, Double minPrice, Double maxPrice, Double avgPrice) {
        this.dates = dates;
        this.prices = prices;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
        this.avgPrice = avgPrice;
    }

    public String[] getDates() {
        return dates;
    }

    public void setDates(String[] dates) {
        this.dates = dates;
    }

    public Double[] getPrices() {
        return prices;
    }

    public void setPrices(Double[] prices) {
        this.prices = prices;
    }

    public Double getMinPrice() {
        return minPrice;
    }

    public void setMinPrice(Double minPrice) {
        this.minPrice = minPrice;
    }

    public Double getMaxPrice() {
        return maxPrice;
    }

    public void setMaxPrice(Double maxPrice) {
        this.maxPrice = maxPrice;
    }

    public Double getAvgPrice() {
        return avgPrice;
    }

    public void setAvgPrice(Double avgPrice) {
        this.avgPrice = avgPrice;
    }
}
