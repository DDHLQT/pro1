package com.example.price.service;

import com.example.price.dto.PriceDTO;
import java.time.LocalDate;
import java.util.List;

public interface PriceService {

    PriceDTO createPrice(PriceDTO priceDTO);

    PriceDTO getPriceById(Integer id);

    List<PriceDTO> getPricesByProductId(Integer productId);

    List<PriceDTO> getPricesByMarketName(String marketName);

    List<PriceDTO> getPricesByProductAndMarket(Integer productId, String marketName);

    List<PriceDTO> getPricesByProductAndDates(Integer productId, LocalDate startDate, LocalDate endDate);

    List<PriceDTO> getPricesByMarketAndDates(String marketName, LocalDate startDate, LocalDate endDate);

    List<PriceDTO> getLatestPricesByProduct(Integer productId);

    Double getAvgPrice(Integer productId, String marketName);

    List<PriceDTO> getAllPrices();

    PriceDTO updatePrice(Integer id, PriceDTO priceDTO);

    boolean deletePrice(Integer id);
}
