package com.example.price.controller;

import com.example.price.dto.*;
import com.example.price.entity.Price;
import com.example.price.entity.Product;
import com.example.price.repository.PriceRepository;
import com.example.price.service.PriceService;
import com.example.price.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/market")
@RequiredArgsConstructor
public class MarketController {

    private final PriceService priceService;
    private final ProductService productService;
    private final PriceRepository priceRepository;

    /**
     * 获取行情列表（前端专用接口）
     */
    @GetMapping("/prices")
    public ApiResponse<Map<String, Object>> getMarketPrices(
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "15") Integer pageSize,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String sortField,
            @RequestParam(defaultValue = "desc") String sortOrder) {

        try {
            // 使用分页查询
            Pageable pageable = PageRequest.of(page - 1, pageSize);
            Page<Price> pricePage = priceRepository.findAllByOrderByRecordDateDesc(pageable);
            
            // 获取总数
            long total = priceRepository.count();

            // 转换为前端需要的格式
            List<MarketPriceDTO> marketPrices = pricePage.getContent().stream()
                    .map(this::convertPriceEntityToMarketPriceDTO)
                    .collect(Collectors.toList());

            // 构建返回数据
            Map<String, Object> data = new HashMap<>();
            data.put("list", marketPrices);
            data.put("total", total);
            data.put("page", page);
            data.put("pageSize", pageSize);

            return ApiResponse.success(data);
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.error("获取行情列表失败");
        }
    }

    /**
     * 获取价格走势数据
     */
    @GetMapping("/trend/{productId}")
    public ApiResponse<TrendDataDTO> getPriceTrend(
            @PathVariable String productId,
            @RequestParam(defaultValue = "30") Integer days) {

        try {
            // 获取产品价格历史
            List<com.example.price.dto.PriceDTO> prices = priceService.getPricesByProductId(
                    Integer.parseInt(productId.replace("prod_", ""))
            );

            if (prices.isEmpty()) {
                return ApiResponse.error("未找到价格数据");
            }

            // 生成趋势数据
            List<String> dateList = new ArrayList<>();
            List<Double> priceList = new ArrayList<>();

            LocalDate now = LocalDate.now();
            for (int i = days - 1; i >= 0; i--) {
                LocalDate date = now.minusDays(i);
                dateList.add(date.format(java.time.format.DateTimeFormatter.ofPattern("MM-dd")));

                // 查找该日期的价格（简化处理，取最近的价格）
                Double price = prices.stream()
                        .filter(p -> p.getRecordDate() != null)
                        .filter(p -> p.getRecordDate().equals(date))
                        .findFirst()
                        .map(p -> p.getPrice() != null ? p.getPrice().doubleValue() : 0.0)
                        .orElse(prices.get(0).getPrice() != null ? prices.get(0).getPrice().doubleValue() + (Math.random() - 0.5) : 0.0);

                priceList.add(price);
            }

            // 计算统计数据
            Double minPrice = priceList.stream().min(Comparator.naturalOrder()).orElse(0.0);
            Double maxPrice = priceList.stream().max(Comparator.naturalOrder()).orElse(0.0);
            Double avgPrice = priceList.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);

            TrendDataDTO trendData = new TrendDataDTO();
            trendData.setDates(dateList.toArray(new String[0]));
            trendData.setPrices(priceList.toArray(new Double[0]));
            trendData.setMinPrice(minPrice);
            trendData.setMaxPrice(maxPrice);
            trendData.setAvgPrice(avgPrice);

            return ApiResponse.success(trendData);
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.error("获取价格走势失败");
        }
    }

    /**
     * 获取行情资讯
     */
    @GetMapping("/news")
    public ApiResponse<List<NewsDTO>> getMarketNews(
            @RequestParam(defaultValue = "5") Integer limit,
            @RequestParam(defaultValue = "consultation") String type) {

        try {
            // 返回模拟资讯数据
            List<NewsDTO> newsList = generateMockNews(limit);
            return ApiResponse.success(newsList);
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.error("获取资讯失败");
        }
    }

    /**
     * 获取热门分类
     */
    @GetMapping("/hot-categories")
    public ApiResponse<List<CategoryDTO>> getHotCategories() {
        try {
            List<CategoryDTO> categories = Arrays.asList(
                    new CategoryDTO("水果", "/category/fruits"),
                    new CategoryDTO("蔬菜", "/category/vegetables"),
                    new CategoryDTO("粮油米面", "/category/grains"),
                    new CategoryDTO("畜牧水产", "/category/livestock"),
                    new CategoryDTO("农资农机", "/category/supplies")
            );
            return ApiResponse.success(categories);
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.error("获取热门分类失败");
        }
    }

    /**
     * 搜索接口
     */
    @GetMapping("/search")
    public ApiResponse<Map<String, Object>> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "product") String type) {

        try {
            List<MarketPriceDTO> results = new ArrayList<>();

            if ("product".equals(type)) {
                // 搜索产品
                List<com.example.price.dto.ProductDTO> products = productService.getProductsByNameContaining(keyword);
                results = products.stream()
                        .map(p -> {
                            List<com.example.price.dto.PriceDTO> prices = priceService.getPricesByProductId(p.getProductId());
                            if (!prices.isEmpty()) {
                                return convertToMarketPriceDTO(prices.get(0), p);
                            }
                            return null;
                        })
                        .filter(Objects::nonNull)
                        .collect(Collectors.toList());
            }

            Map<String, Object> data = new HashMap<>();
            data.put("list", results);
            data.put("total", results.size());

            return ApiResponse.success(data);
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.error("搜索失败");
        }
    }

    /**
     * 辅助方法：将Price实体转换为MarketPriceDTO
     */
    private MarketPriceDTO convertPriceEntityToMarketPriceDTO(Price price) {
        MarketPriceDTO dto = new MarketPriceDTO();
        dto.setId(price.getId() != null ? price.getId().longValue() : null);
        
        Product product = price.getProduct();
        if (product != null) {
            dto.setProduct(product.getName());
            dto.setProductId(product.getProductId() != null ? product.getProductId().longValue() : null);
        }
        
        dto.setOrigin(price.getMarketName());
        dto.setPrice(price.getPrice() != null ? price.getPrice().doubleValue() : 0.0);
        dto.setUnit("斤");

        if (price.getRecordDate() != null) {
            LocalDateTime dateTime = price.getRecordDate().atStartOfDay();
            dto.setTime(dateTime.toString());
        } else if (price.getCreatedAt() != null) {
            LocalDateTime dateTime = price.getCreatedAt().atStartOfDay();
            dto.setTime(dateTime.toString());
        } else {
            dto.setTime(LocalDateTime.now().toString());
        }

        double trend = Math.random() - 0.5;
        if (trend > 0.1) {
            dto.setTrend("rise");
            dto.setTrendValue("+" + String.format("%.2f", trend * 10) + "%");
        } else if (trend < -0.1) {
            dto.setTrend("fall");
            dto.setTrendValue(String.format("%.2f", trend * 10) + "%");
        } else {
            dto.setTrend("keep");
            dto.setTrendValue("0%");
        }

        return dto;
    }

    /**
     * 辅助方法：转换为前端需要的MarketPriceDTO格式
     */
    private MarketPriceDTO convertToMarketPriceDTO(com.example.price.dto.PriceDTO priceDTO) {
        MarketPriceDTO dto = new MarketPriceDTO();
        dto.setId(priceDTO.getId() != null ? priceDTO.getId().longValue() : null);
        dto.setProduct(priceDTO.getProductName());
        dto.setOrigin(priceDTO.getMarketName());
        dto.setPrice(priceDTO.getPrice() != null ? priceDTO.getPrice().doubleValue() : 0.0);
        dto.setUnit("斤");

        // 转换时间
        if (priceDTO.getRecordDate() != null) {
            LocalDateTime dateTime = priceDTO.getRecordDate().atStartOfDay();
            dto.setTime(dateTime.toString());
        } else if (priceDTO.getCreatedAt() != null) {
            LocalDateTime dateTime = priceDTO.getCreatedAt().atStartOfDay();
            dto.setTime(dateTime.toString());
        } else {
            dto.setTime(LocalDateTime.now().toString());
        }

        // 计算趋势（模拟）
        double trend = Math.random() - 0.5;
        if (trend > 0.1) {
            dto.setTrend("rise");
            dto.setTrendValue("+" + String.format("%.2f", trend * 10) + "%");
        } else if (trend < -0.1) {
            dto.setTrend("fall");
            dto.setTrendValue(String.format("%.2f", trend * 10) + "%");
        } else {
            dto.setTrend("keep");
            dto.setTrendValue("0%");
        }

        dto.setProductId((long) priceDTO.getProductId());
        return dto;
    }

    private MarketPriceDTO convertToMarketPriceDTO(com.example.price.dto.PriceDTO priceDTO,
                                                   com.example.price.dto.ProductDTO product) {
        MarketPriceDTO dto = convertToMarketPriceDTO(priceDTO);
        dto.setProduct(product.getName());
        dto.setProductId((long) product.getProductId());
        return dto;
    }

    /**
     * 生成模拟资讯数据
     */
    private List<NewsDTO> generateMockNews(int limit) {
        List<NewsDTO> newsList = new ArrayList<>();
        String[] titles = {
                "今日全国苹果价格走势分析",
                "春节前蔬菜供应充足，价格平稳",
                "橙子市场价格持续上涨",
                "海南香蕉大量上市",
                "云南葡萄抢鲜上市",
                "草莓价格小幅回落"
        };

        for (int i = 0; i < Math.min(limit, titles.length); i++) {
            NewsDTO news = new NewsDTO();
            news.setId((long) i);
            news.setTitle(titles[i]);
            news.setImageUrl("hsl(" + (i * 60) + ", 70%, 80%)");
            news.setSummary("这里是新闻摘要，详细介绍价格走势和市场分析...");
            news.setPublishTime(LocalDateTime.now().minusDays(i).toString());
            news.setLink("/news/" + i);
            newsList.add(news);
        }

        return newsList;
    }
}
