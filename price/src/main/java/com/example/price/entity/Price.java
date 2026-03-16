package com.example.price.entity;

import javax.persistence.*;
import lombok.*;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * 价格记录表 - 存储各市场的产品价格历史记录
 */
@Entity
@Table(name = "price_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Price implements Serializable {
    private static final long serialVersionUID = 1L;

    /**
     * 主键ID
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    /**
     * 关联的产品
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false, referencedColumnName = "product_id")
    private Product product;

    /**
     * 市场名称（岳各庄、新发地、大洋路市场、东郊市场、水屯等）
     */
    @Column(name = "market_name", nullable = false, length = 50)
    private String marketName;

    /**
     * 价格
     */
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    /**
     * 记录日期
     */
    @Column(name = "date")
    private LocalDate recordDate;

    /**
     * 创建日期
     */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDate createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDate.now();
        if (recordDate == null) {
            recordDate = LocalDate.now();
        }
    }
}
