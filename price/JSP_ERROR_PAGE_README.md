# JSP错误页面使用说明

## 已完成的配置

### 1. 添加了JSP支持依赖
- `tomcat-embed-jasper`：JSP解析器
- `jstl`：JSP标准标签库

### 2. 配置文件修改
- `application.properties`：添加了JSP视图解析器配置

### 3. 创建的文件
- `src/main/webapp/WEB-INF/jsp/error.jsp`：错误显示页面
- `GlobalExceptionHandler.java`：全局异常处理器
- `TestErrorController.java`：测试错误页面

## 使用方法

### 查看错误页面

访问以下URL来测试不同类型的错误：

1. **空指针异常**：`http://localhost:8080/test/nullpointer`
2. **非法参数异常**：`http://localhost:8080/test/illegalargument`
3. **运行时异常**：`http://localhost:8080/test/runtime`
4. **算术异常**：`http://localhost:8080/test/arithmetic`

### 错误页面显示内容

错误页面会显示：
- HTTP状态码
- 错误类型
- 错误消息
- 请求URI
- Servlet名称
- 完整的堆栈跟踪
- 根本原因（Root Cause）

## 注意事项

1. **Spring Boot与JSP的限制**：
   - Spring Boot 2.7+ 对JSP支持有限
   - 建议使用Thymeleaf作为替代方案

2. **JSP文件位置**：
   - 必须在 `src/main/webapp/WEB-INF/jsp/` 目录下
   - 这样可以防止直接访问JSP文件

3. **启动项目**：
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

## 自定义错误页面

你可以修改 `error.jsp` 文件来自定义错误页面的样式和显示内容。

## 在实际代码中捕获异常

在你的Controller中抛出异常，它们会被自动捕获并显示在错误页面上：

```java
@Controller
public class MyController {

    @GetMapping("/my-endpoint")
    public String myMethod() {
        // 你的业务逻辑
        if (someCondition) {
            throw new RuntimeException("发生了错误");
        }
        return "success";
    }
}
```

异常会被 `GlobalExceptionHandler` 捕获并传递给 `error.jsp` 显示。
