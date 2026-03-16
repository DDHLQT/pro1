package com.example.price.repository;

import com.example.price.entity.Price;
import com.example.price.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * 价格记录数据访问接口
 */
@Repository
public interface PriceRepository extends JpaRepository<Price, Integer> {

    /**
     * 根据产品查询价格记录
     */
    List<Price> findByProduct(Product product);

    /**
     * 根据产品ID查询价格记录
     */
    @Query("SELECT p FROM Price p WHERE p.product.productId = :productId")
    List<Price> findByProductId(@Param("productId") Integer productId);

    /**
     * 根据市场名称查询价格记录
     */
    List<Price> findByMarketName(String marketName);

    /**
     * 根据产品ID和市场名称查询价格记录
     */
    @Query("SELECT p FROM Price p WHERE p.product.productId = :productId AND p.marketName = :marketName")
    List<Price> findByProductAndMarket(@Param("productId") Integer productId,
                                          @Param("marketName") String marketName);

    /**
     * 根据产品ID查询指定日期范围的价格记录
     */
    @Query("SELECT p FROM Price p WHERE p.product.productId = :productId " +
           "AND p.recordDate BETWEEN :startDate AND :endDate")
    List<Price> findByProductAndDates(@Param("productId") Integer productId,
                                        @Param("startDate") LocalDate startDate,
                                        @Param("endDate") LocalDate endDate);

    /**
     * 根据市场名称查询指定日期范围的价格记录
     */
    @Query("SELECT p FROM Price p WHERE p.marketName = :marketName " +
           "AND p.recordDate BETWEEN :startDate AND :endDate")
    List<Price> findByMarketAndDates(@Param("marketName") String marketName,
                                       @Param("startDate") LocalDate startDate,
                                       @Param("endDate") LocalDate endDate);

    /**
     * 获取产品在所有市场的最新价格记录
     */
    @Query("SELECT p FROM Price p WHERE p.product.productId = :productId " +
           "AND p.recordDate = (SELECT MAX(pr.recordDate) FROM Price pr WHERE pr.product.productId = :productId)")
    List<Price> findLatestByProduct(@Param("productId") Integer productId);

    /**
     * 计算产品在指定市场的平均价格
     */
    @Query("SELECT AVG(p.price) FROM Price p WHERE p.product.productId = :productId AND p.marketName = :marketName")
    Double findAvgPrice(@Param("productId") Integer productId,
                        @Param("marketName") String marketName);

    /**
     * 分页获取所有价格记录
     */
    Page<Price> findAllByOrderByRecordDateDesc(Pageable pageable);

    /**
     * 获取价格记录总数
     */
    long count();
}
