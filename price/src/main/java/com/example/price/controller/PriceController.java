package com.example.price.controller;

import com.example.price.dto.PriceDTO;
import com.example.price.service.PriceService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/prices")
@RequiredArgsConstructor
public class PriceController {

    private final PriceService priceService;

    @PostMapping
    public ResponseEntity<PriceDTO> createPrice(@RequestBody PriceDTO priceDTO) {
        try {
            PriceDTO createdPrice = priceService.createPrice(priceDTO);
            return new ResponseEntity<>(createdPrice, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<PriceDTO> getPriceById(@PathVariable Integer id) {
        try {
            PriceDTO price = priceService.getPriceById(id);
            return new ResponseEntity<>(price, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping
    public ResponseEntity<List<PriceDTO>> getAllPrices() {
        List<PriceDTO> prices = priceService.getAllPrices();
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<PriceDTO>> getPricesByProductId(@PathVariable Integer productId) {
        List<PriceDTO> prices = priceService.getPricesByProductId(productId);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/market/{marketName}")
    public ResponseEntity<List<PriceDTO>> getPricesByMarketName(@PathVariable String marketName) {
        List<PriceDTO> prices = priceService.getPricesByMarketName(marketName);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/product/{productId}/market/{marketName}")
    public ResponseEntity<List<PriceDTO>> getPricesByProductAndMarket(
            @PathVariable Integer productId,
            @PathVariable String marketName) {
        List<PriceDTO> prices = priceService.getPricesByProductAndMarket(productId, marketName);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/product/{productId}/dates")
    public ResponseEntity<List<PriceDTO>> getPricesByProductAndDates(
            @PathVariable Integer productId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<PriceDTO> prices = priceService.getPricesByProductAndDates(productId, startDate, endDate);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/market/{marketName}/dates")
    public ResponseEntity<List<PriceDTO>> getPricesByMarketAndDates(
            @PathVariable String marketName,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<PriceDTO> prices = priceService.getPricesByMarketAndDates(marketName, startDate, endDate);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/product/{productId}/latest")
    public ResponseEntity<List<PriceDTO>> getLatestPricesByProduct(@PathVariable Integer productId) {
        List<PriceDTO> prices = priceService.getLatestPricesByProduct(productId);
        return new ResponseEntity<>(prices, HttpStatus.OK);
    }

    @GetMapping("/product/{productId}/market/{marketName}/avg")
    public ResponseEntity<Double> getAvgPrice(
            @PathVariable Integer productId,
            @PathVariable String marketName) {
        Double avgPrice = priceService.getAvgPrice(productId, marketName);
        return new ResponseEntity<>(avgPrice, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PriceDTO> updatePrice(
            @PathVariable Integer id,
            @RequestBody PriceDTO priceDTO) {
        try {
            PriceDTO updatedPrice = priceService.updatePrice(id, priceDTO);
            return new ResponseEntity<>(updatedPrice, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePrice(@PathVariable Integer id) {
        boolean deleted = priceService.deletePrice(id);
        if (deleted) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
