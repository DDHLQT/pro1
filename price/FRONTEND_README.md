# 农产品价格行情前端项目

这是一个基于Vue 3的农产品价格行情查询前端应用，采用现代化的前端技术栈，提供实时农产品价格行情展示和查询功能。

## 项目特点

- ✨ **Vue 3 CDN模式**：无需构建工具，直接运行
- 📊 **ECharts图表**：专业的价格走势可视化
- 🎨 **现代化UI**：参考惠农网设计，界面美观
- 📱 **响应式设计**：支持桌面端和移动端
- 🚀 **模块化架构**：组件化开发，易于维护

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **图表库**: ECharts 5.4.3
- **样式**: 原生CSS
- **HTTP客户端**: Fetch API
- **构建方式**: CDN引入，无需打包

## 目录结构

```
src/main/resources/static/
├── index.html              # 主页面
├── css/
│   └── style.css          # 样式文件
└── js/
    ├── api.js             # API服务层
    ├── app.js             # 主应用逻辑
    └── components.js      # Vue组件定义
```

## 快速开始

### 1. 启动Spring Boot后端

```bash
cd price
./mvnw spring-boot:run
```

### 2. 访问应用

打开浏览器访问: `http://localhost:8080/index.html`

## 功能模块

### 核心功能

1. **价格行情列表**
   - 实时农产品价格展示
   - 涨跌趋势标识
   - 价格走势图查看
   - 分页浏览

2. **智能搜索**
   - 多维度搜索（产品/供应/店铺/资讯）
   - 防抖优化
   - 热门分类推荐

3. **价格走势图**
   - ECharts可视化
   - 支持多时间段查看
   - 交互式图表

4. **行情资讯**
   - 资讯列表展示
   - 图片新闻
   - 推荐内容

### 页面组件

#### SearchBar - 搜索框组件
```vue
<search-bar
    :search-types="searchTypes"
    :hot-categories="hotCategories"
    @search="handleSearch">
</search-bar>
```

#### PriceListItem - 价格列表项组件
```vue
<price-list-item
    :data="item"
    :index="index"
    @show-trend="showTrendChart">
</price-list-item>
```

#### Pagination - 分页组件
```vue
<pagination
    :current="pagination.current"
    :page-size="pagination.pageSize"
    :total="pagination.total"
    @change="handlePageChange">
</pagination>
```

#### TrendModal - 趋势图弹窗组件
```vue
<trend-modal
    v-if="showTrendModal"
    :product-data="currentProduct"
    @close="closeTrendModal">
</trend-modal>
```

## API接口说明

### 1. 获取行情列表
```
GET /api/market/prices
```

参数：
- `page`: 页码（默认1）
- `pageSize`: 每页条数（默认15）
- `category`: 产品分类（可选）
- `keyword`: 搜索关键词（可选）
- `sortField`: 排序字段（可选）
- `sortOrder`: 排序方向（默认desc）

响应：
```json
{
  "code": 200,
  "data": {
    "list": [
      {
        "id": "price_1",
        "time": "2025-02-06T10:00:00Z",
        "product": "红富士苹果",
        "origin": "山东烟台",
        "price": 5.50,
        "unit": "斤",
        "trend": "rise",
        "trendValue": "+2.5%",
        "productId": "prod_1"
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 15
  }
}
```

### 2. 获取价格走势
```
GET /api/market/trend/{productId}
```

参数：
- `days`: 天数（默认30）

响应：
```json
{
  "code": 200,
  "data": {
    "dates": ["01-06", "01-07", ...],
    "prices": [5.2, 5.3, ...],
    "minPrice": 4.8,
    "maxPrice": 6.2,
    "avgPrice": 5.5
  }
}
```

### 3. 获取行情资讯
```
GET /api/market/news
```

参数：
- `limit`: 条数（默认5）
- `type`: 类型（consultation/recommend）

响应：
```json
{
  "code": 200,
  "data": [
    {
      "id": "news_1",
      "title": "今日全国苹果价格走势分析",
      "imageUrl": "https://...",
      "summary": "新闻摘要...",
      "publishTime": "2025-02-06T10:00:00Z",
      "link": "/news/1"
    }
  ]
}
```

### 4. 获取热门分类
```
GET /api/market/hot-categories
```

响应：
```json
{
  "code": 200,
  "data": [
    {"name": "水果", "url": "/category/fruits"},
    {"name": "蔬菜", "url": "/category/vegetables"}
  ]
}
```

## 样式规范

### 主题色
- 主色: `#39BF3E` (绿色) / `#45B035` (深绿)
- 辅助色: `#FF7D1C` / `#FD473B` (橙色渐变)
- 背景: `#FFFFFF` / `#F2F2F2` / `#F4F4F4`
- 边框: `#DDDDDD`

### 价格颜色
- 上涨: `#f9696c`
- 下跌: `#45B035`
- 持平: `#151515`

### 字体
- 主字体: PingFangSC-Regular
- 数字字体: Helvetica
- 字号: 12px / 14px / 16px / 18px

## 开发说明

### 模拟数据模式

当前前端集成了模拟数据模式，当API请求失败时会自动使用模拟数据，方便前端开发和调试。

在 `js/api.js` 中的 `getMockData()` 方法可以修改模拟数据。

### 自定义配置

1. **修改主题色**
   - 编辑 `css/style.css` 中的CSS变量

2. **调整页面布局**
   - 修改 `index.html` 中的容器结构

3. **添加新组件**
   - 在 `js/components.js` 中定义组件
   - 在 `index.html` 和 `js/app.js` 中注册和使用

### 性能优化建议

1. 使用CDN加速静态资源
2. 启用Gzip压缩
3. 实现虚拟滚动（大数据量）
4. 图片懒加载
5. 组件按需加载

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 后续开发计划

- [ ] 添加用户登录注册功能
- [ ] 实现价格预警订阅
- [ ] 添加数据导出功能
- [ ] 支持更多图表类型
- [ ] 移动端适配优化
- [ ] 国际化支持

## 常见问题

**Q: 如何修改API接口地址？**

A: 在 `js/api.js` 中修改 `this.baseURL` 的值。

**Q: 如何关闭模拟数据模式？**

A: 删除或注释 `api.js` 中的 `get catch` 块中的模拟数据返回逻辑。

**Q: 图表不显示怎么办？**

A: 检查ECharts CDN是否正常加载，以及容器是否有高度。

**Q: 如何部署到生产环境？**

A: 将 `src/main/resources/static/` 目录下的所有文件部署到Web服务器即可。

## 技术支持

如有问题，请联系开发团队或提交Issue。

## 许可证

MIT License
