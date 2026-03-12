# 农产品价格行情系统

一个基于 Spring Boot 和 Vue 3 的农产品价格行情查询系统，提供实时价格展示、趋势分析和智能搜索功能。

## 技术栈

### 后端
- **Spring Boot 4.0.2** - Java 应用框架
- **Spring Data JPA** - 数据持久化
- **PostgreSQL** - 关系型数据库
- **Redis** - 缓存
- **Quartz** - 定时任务
- **GraphQL** - API 查询语言

### 前端
- **Vue 3** - 前端框架
- **ECharts** - 数据可视化
- **原生 CSS** - 样式

## 快速开始

### 方式一：使用 Docker（推荐）

```bash
# 1. 克隆项目
git clone <repository-url>
cd price

# 2. 启动服务
./docker.sh start

# 3. 访问应用
# 前端: http://localhost:8080/index.html
# API:  http://localhost:8080/api
```

**更多 Docker 命令：**
```bash
./docker.sh help          # 查看所有命令
./docker.sh dev          # 启动开发环境
./docker.sh logs         # 查看日志
./docker.sh stop         # 停止服务
./docker.sh status       # 查看状态
```

详细说明请查看 [DOCKER.md](DOCKER.md)

### 方式二：本地运行

#### 前置要求
- JDK 17+
- Maven 3.8+
- PostgreSQL 14+
- Redis 6+

#### 启动步骤

1. **启动数据库**
```bash
# PostgreSQL
docker run -d --name postgres \
  -e POSTGRES_DB=price \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=13698580542dlt \
  -p 5432:5432 \
  postgres:16-alpine

# Redis
docker run -d --name redis \
  -p 6379:6379 \
  redis:7-alpine
```

2. **配置应用**
编辑 `src/main/resources/application.properties`：
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/price
spring.datasource.username=postgres
spring.datasource.password=13698580542dlt
spring.redis.host=localhost
spring.redis.port=6379
```

3. **启动应用**
```bash
./mvnw spring-boot:run
```

## 项目结构

```
price/
├── src/
│   └── main/
│       ├── java/com/example/price/
│       │   ├── controller/        # 控制器层
│       │   ├── service/          # 服务层
│       │   ├── repository/       # 数据访问层
│       │   ├── entity/           # 实体类
│       │   └── dto/             # 数据传输对象
│       └── resources/
│           ├── static/           # 前端静态资源
│           │   ├── index.html
│           │   ├── css/
│           │   └── js/
│           ├── templates/        # Thymeleaf 模板
│           └── application.properties
├── Dockerfile                   # Docker 镜像构建
├── docker-compose.yml          # Docker 编排
├── docker-compose.dev.yml      # 开发环境编排
├── docker.sh                  # Docker 快捷脚本
├── pom.xml                   # Maven 配置
├── FRONTEND_README.md        # 前端开发文档
└── DOCKER.md                 # Docker 部署文档
```

## 功能特性

### 后端功能
- ✅ 农产品价格数据管理
- ✅ RESTful API 接口
- ✅ 数据分页和排序
- ✅ PostgreSQL 数据持久化
- ✅ Redis 缓存支持
- ✅ 定时任务调度
- ✅ GraphQL 查询支持

### 前端功能
- ✅ 实时价格行情列表
- ✅ 价格走势可视化
- ✅ 智能搜索和筛选
- ✅ 分页浏览
- ✅ 响应式设计
- ✅ 行情资讯展示

## API 接口

### 行情列表
```
GET /api/market/prices?page=1&pageSize=15
```

### 价格走势
```
GET /api/market/trend/{productId}?days=30
```

### 行情资讯
```
GET /api/market/news?limit=5&type=consultation
```

### 热门分类
```
GET /api/market/hot-categories
```

详细 API 文档请查看 [FRONTEND_README.md](FRONTEND_README.md)

## 开发指南

### 前端开发
```bash
# 修改前端代码后，刷新浏览器即可看到变化
# 文件位置: src/main/resources/static/
```

详细说明：[FRONTEND_README.md](FRONTEND_README.md)

### 后端开发
```bash
# 编译项目
./mvnw clean install

# 运行测试
./mvnw test

# 跳过测试编译
./mvnw package -DskipTests
```

### Docker 开发模式
```bash
# 启动支持热重载的开发环境
./docker.sh dev

# 前端文件会自动更新
# Java 代码修改后自动重载
```

## 配置说明

### 环境变量
创建 `.env` 文件配置：
```bash
cp .env.example .env
# 编辑 .env 文件
```

### 数据库初始化
首次启动会自动创建数据库表结构。

## 测试

```bash
# 运行所有测试
./mvnw test

# 运行特定测试类
./mvnw test -Dtest=PriceServiceTest

# 运行特定测试方法
./mvnw test -Dtest=PriceServiceTest#testGetPriceById
```

## 部署

### Docker 部署（推荐）
```bash
# 构建镜像
docker build -t price-app:latest .

# 运行容器
docker run -d -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/price \
  price-app:latest

# 或使用 Docker Compose
docker-compose up -d
```

详细说明：[DOCKER.md](DOCKER.md)

### 传统部署
```bash
# 打包
./mvnw clean package -DskipTests

# 运行 JAR
java -jar target/price-0.0.1-SNAPSHOT.jar
```

## 监控和维护

### 健康检查
```bash
# 应用健康状态
curl http://localhost:8080/actuator/health

# Docker 脚本
./docker.sh health
```

### 查看日志
```bash
# Docker 环境
./docker.sh logs

# 本地环境
tail -f logs/spring.log
```

### 数据备份
```bash
# 数据库备份
./docker.sh backup

# 恢复
./docker.sh restore backup_20250206.sql
```

## 性能优化

- ✅ 使用 Redis 缓存热点数据
- ✅ 数据库连接池配置
- ✅ 分页查询避免大数据量
- ✅ 前端懒加载和防抖

## 安全建议

1. 修改默认密码
2. 使用环境变量管理敏感信息
3. 配置 HTTPS
4. 定期更新依赖
5. 启用 CORS 和 CSRF 保护

## 故障排查

### 应用无法启动
```bash
# 查看日志
./docker.sh logs

# 检查端口占用
lsof -i :8080

# 检查数据库连接
./docker.sh db
```

### 前端无法访问
```bash
# 检查静态文件
ls src/main/resources/static/

# 检查网络
curl http://localhost:8080/index.html
```

更多问题请查看 [DOCKER.md](DOCKER.md) 故障排查部分。

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

MIT License

## 联系方式

- 项目地址: [GitHub Repository]
- 问题反馈: [Issues]
- 文档: [Wiki]

## 致谢

- [Spring Boot](https://spring.io/projects/spring-boot)
- [Vue.js](https://vuejs.org/)
- [ECharts](https://echarts.apache.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Redis](https://redis.io/)

---

**注意**: 本项目仅用于学习和演示目的。
