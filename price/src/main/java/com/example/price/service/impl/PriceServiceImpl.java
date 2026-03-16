package com.example.price.service.impl;

import com.example.price.dto.PriceDTO;
import com.example.price.entity.Price;
import com.example.price.entity.Product;
import com.example.price.repository.PriceRepository;
import com.example.price.repository.ProductRepository;
import com.example.price.service.PriceService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PriceServiceImpl implements PriceService {

    private final PriceRepository priceRepository;
    private final ProductRepository productRepository;
    private final EntityMapper entityMapper;

    @Override
    @CacheEvict(value = "prices", allEntries = true)
    public PriceDTO createPrice(PriceDTO priceDTO) {
        Product product = productRepository.findByProductId(priceDTO.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with productId: " + priceDTO.getProductId()));
        Price price = entityMapper.toPriceEntity(priceDTO, product);
        Price savedPrice = priceRepository.save(price);
        return entityMapper.toPriceDTO(savedPrice);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'id:' + #id")
    public PriceDTO getPriceById(Integer id) {
        Price price = priceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Price not found with id: " + id));
        return entityMapper.toPriceDTO(price);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'product:' + #productId")
    public List<PriceDTO> getPricesByProductId(Integer productId) {
        List<Price> prices = priceRepository.findByProductId(productId);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'market:' + #marketName")
    public List<PriceDTO> getPricesByMarketName(String marketName) {
        List<Price> prices = priceRepository.findByMarketName(marketName);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'product_market:' + #productId + ':' + #marketName")
    public List<PriceDTO> getPricesByProductAndMarket(Integer productId, String marketName) {
        List<Price> prices = priceRepository.findByProductAndMarket(productId, marketName);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'product_dates:' + #productId + ':' + #startDate + ':' + #endDate")
    public List<PriceDTO> getPricesByProductAndDates(Integer productId, LocalDate startDate, LocalDate endDate) {
        List<Price> prices = priceRepository.findByProductAndDates(productId, startDate, endDate);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'market_dates:' + #marketName + ':' + #startDate + ':' + #endDate")
    public List<PriceDTO> getPricesByMarketAndDates(String marketName, LocalDate startDate, LocalDate endDate) {
        List<Price> prices = priceRepository.findByMarketAndDates(marketName, startDate, endDate);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'latest:' + #productId")
    public List<PriceDTO> getLatestPricesByProduct(Integer productId) {
        List<Price> prices = priceRepository.findLatestByProduct(productId);
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'avg:' + #productId + ':' + #marketName")
    public Double getAvgPrice(Integer productId, String marketName) {
        return priceRepository.findAvgPrice(productId, marketName);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "prices", key = "'all'")
    public List<PriceDTO> getAllPrices() {
        List<Price> prices = priceRepository.findAll();
        return entityMapper.toPriceDTOList(prices);
    }

    @Override
    @CacheEvict(value = "prices", allEntries = true)
    public PriceDTO updatePrice(Integer id, PriceDTO priceDTO) {
        Price existingPrice = priceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Price not found with id: " + id));
        Product product = productRepository.findByProductId(priceDTO.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with productId: " + priceDTO.getProductId()));
        existingPrice.setProduct(product);
        existingPrice.setMarketName(priceDTO.getMarketName());
        existingPrice.setPrice(priceDTO.getPrice());
        existingPrice.setRecordDate(priceDTO.getRecordDate());
        Price updatedPrice = priceRepository.save(existingPrice);
        return entityMapper.toPriceDTO(updatedPrice);
    }

    @Override
    @CacheEvict(value = "prices", allEntries = true)
    public boolean deletePrice(Integer id) {
        if (priceRepository.existsById(id)) {
            priceRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
