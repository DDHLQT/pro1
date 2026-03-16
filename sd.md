dhq@DHQ000:~/pro1$  /usr/bin/env /usr/lib/jvm/java-21-openjdk-amd64/bin/java @/tmp/cp_8zsfp574w1mrtktt4grckkqii.argfile com.example.price.PriceApplication 
18:37:23.955 [Thread-0] DEBUG org.springframework.boot.devtools.restart.classloader.RestartClassLoader - Created RestartClassLoader org.springframework.boot.devtools.restart.classloader.RestartClassLoader@3efd2280

  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v2.7.18)

2026-03-12 18:37:24.183  INFO 136214 --- [  restartedMain] com.example.price.PriceApplication       : Starting PriceApplication using Java 21.0.10 on DHQ000 with PID 136214 (/home/dhq/pro1/price/target/classes started by dhq in /home/dhq/pro1)
2026-03-12 18:37:24.184  INFO 136214 --- [  restartedMain] com.example.price.PriceApplication       : No active profile set, falling back to 1 default profile: "default"
2026-03-12 18:37:24.224 DEBUG 136214 --- [  restartedMain] o.s.b.devtools.restart.ChangeableUrls    : Matching URLs for reloading : [file:/home/dhq/pro1/price/target/classes/]
2026-03-12 18:37:24.224 DEBUG 136214 --- [  restartedMain] o.s.b.d.settings.DevToolsSettings        : Included patterns for restart : []
2026-03-12 18:37:24.224 DEBUG 136214 --- [  restartedMain] o.s.b.d.settings.DevToolsSettings        : Excluded patterns for restart : [/spring-boot-starter-[\w-]+/, /spring-boot/(bin|build|out)/, /spring-boot-starter/(bin|build|out)/, /spring-boot-devtools/(bin|build|out)/, /spring-boot-actuator/(bin|build|out)/, /spring-boot-autoconfigure/(bin|build|out)/]
2026-03-12 18:37:24.224  INFO 136214 --- [  restartedMain] .e.DevToolsPropertyDefaultsPostProcessor : Devtools property defaults active! Set 'spring.devtools.add-properties' to 'false' to disable
2026-03-12 18:37:24.224  INFO 136214 --- [  restartedMain] .e.DevToolsPropertyDefaultsPostProcessor : For additional web related logging consider setting the 'logging.level.web' property to 'DEBUG'
2026-03-12 18:37:24.750  INFO 136214 --- [  restartedMain] .s.d.r.c.RepositoryConfigurationDelegate : Bootstrapping Spring Data JPA repositories in DEFAULT mode.
2026-03-12 18:37:24.794  INFO 136214 --- [  restartedMain] .s.d.r.c.RepositoryConfigurationDelegate : Finished Spring Data repository scanning in 38 ms. Found 2 JPA repository interfaces.
2026-03-12 18:37:25.244  INFO 136214 --- [  restartedMain] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat initialized with port(s): 8080 (http)
2026-03-12 18:37:25.250  INFO 136214 --- [  restartedMain] o.apache.catalina.core.StandardService   : Starting service [Tomcat]
2026-03-12 18:37:25.251  INFO 136214 --- [  restartedMain] org.apache.catalina.core.StandardEngine  : Starting Servlet engine: [Apache Tomcat/9.0.83]
2026-03-12 18:37:25.397  INFO 136214 --- [  restartedMain] org.apache.jasper.servlet.TldScanner     : At least one JAR was scanned for TLDs yet contained no TLDs. Enable debug logging for this logger for a complete list of JARs that were scanned but no TLDs were found in them. Skipping unneeded JARs during scanning can improve startup time and JSP compilation time.
2026-03-12 18:37:25.402  INFO 136214 --- [  restartedMain] o.a.c.c.C.[Tomcat].[localhost].[/]       : Initializing Spring embedded WebApplicationContext
2026-03-12 18:37:25.402  INFO 136214 --- [  restartedMain] w.s.c.ServletWebServerApplicationContext : Root WebApplicationContext: initialization completed in 1177 ms
2026-03-12 18:37:25.496  INFO 136214 --- [  restartedMain] o.hibernate.jpa.internal.util.LogHelper  : HHH000204: Processing PersistenceUnitInfo [name: default]
2026-03-12 18:37:25.522  INFO 136214 --- [  restartedMain] org.hibernate.Version                    : HHH000412: Hibernate ORM core version 5.6.15.Final
2026-03-12 18:37:25.625  INFO 136214 --- [  restartedMain] o.hibernate.annotations.common.Version   : HCANN000001: Hibernate Commons Annotations {5.1.2.Final}
2026-03-12 18:37:25.672  INFO 136214 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Starting...
2026-03-12 18:37:25.858  INFO 136214 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Start completed.
2026-03-12 18:37:25.867  INFO 136214 --- [  restartedMain] org.hibernate.dialect.Dialect            : HHH000400: Using dialect: org.hibernate.dialect.PostgreSQLDialect
2026-03-12 18:37:26.261  INFO 136214 --- [  restartedMain] o.h.e.t.j.p.i.JtaPlatformInitiator       : HHH000490: Using JtaPlatform implementation: [org.hibernate.engine.transaction.jta.platform.internal.NoJtaPlatform]
2026-03-12 18:37:26.266  INFO 136214 --- [  restartedMain] j.LocalContainerEntityManagerFactoryBean : Initialized JPA EntityManagerFactory for persistence unit 'default'
2026-03-12 18:37:26.608  WARN 136214 --- [  restartedMain] JpaBaseConfiguration$JpaWebConfiguration : spring.jpa.open-in-view is enabled by default. Therefore, database queries may be performed during view rendering. Explicitly configure spring.jpa.open-in-view to disable this warning
2026-03-12 18:37:26.730  INFO 136214 --- [  restartedMain] o.s.b.a.w.s.WelcomePageHandlerMapping    : Adding welcome page: class path resource [static/index.html]
2026-03-12 18:37:26.840 DEBUG 136214 --- [  restartedMain] o.s.b.d.livereload.LiveReloadServer      : Starting live reload server on port 35729
2026-03-12 18:37:26.840  WARN 136214 --- [  restartedMain] o.s.b.d.a.OptionalLiveReloadServer       : Unable to start LiveReload server
2026-03-12 18:37:26.842 DEBUG 136214 --- [  restartedMain] o.s.b.d.a.OptionalLiveReloadServer       : Live reload start error

java.net.BindException: Address already in use
        at java.base/sun.nio.ch.Net.bind0(Native Method) ~[na:na]
        at java.base/sun.nio.ch.Net.bind(Net.java:577) ~[na:na]
        at java.base/sun.nio.ch.Net.bind(Net.java:566) ~[na:na]
        at java.base/sun.nio.ch.NioSocketImpl.bind(NioSocketImpl.java:636) ~[na:na]
        at java.base/java.net.ServerSocket.bind(ServerSocket.java:391) ~[na:na]
        at java.base/java.net.ServerSocket.<init>(ServerSocket.java:278) ~[na:na]
        at java.base/java.net.ServerSocket.<init>(ServerSocket.java:171) ~[na:na]
        at org.springframework.boot.devtools.livereload.LiveReloadServer.start(LiveReloadServer.java:114) ~[spring-boot-devtools-2.7.18.jar:2.7.18]
        at org.springframework.boot.devtools.autoconfigure.OptionalLiveReloadServer.startServer(OptionalLiveReloadServer.java:57) ~[spring-boot-devtools-2.7.18.jar:2.7.18]
        at org.springframework.boot.devtools.autoconfigure.OptionalLiveReloadServer.afterPropertiesSet(OptionalLiveReloadServer.java:49) ~[spring-boot-devtools-2.7.18.jar:2.7.18]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.invokeInitMethods(AbstractAutowireCapableBeanFactory.java:1863) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.initializeBean(AbstractAutowireCapableBeanFactory.java:1800) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.doCreateBean(AbstractAutowireCapableBeanFactory.java:620) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.createBean(AbstractAutowireCapableBeanFactory.java:542) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.lambda$doGetBean$0(AbstractBeanFactory.java:335) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.DefaultSingletonBeanRegistry.getSingleton(DefaultSingletonBeanRegistry.java:234) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.doGetBean(AbstractBeanFactory.java:333) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.getBean(AbstractBeanFactory.java:208) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.DefaultListableBeanFactory.preInstantiateSingletons(DefaultListableBeanFactory.java:955) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.context.support.AbstractApplicationContext.finishBeanFactoryInitialization(AbstractApplicationContext.java:929) ~[spring-context-5.3.31.jar:5.3.31]
        at org.springframework.context.support.AbstractApplicationContext.refresh(AbstractApplicationContext.java:591) ~[spring-context-5.3.31.jar:5.3.31]
        at org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext.refresh(ServletWebServerApplicationContext.java:147) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.refresh(SpringApplication.java:732) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.refreshContext(SpringApplication.java:409) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:308) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:1300) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:1289) ~[spring-boot-2.7.18.jar:2.7.18]
        at com.example.price.PriceApplication.main(PriceApplication.java:10) ~[classes/:na]
        at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103) ~[na:na]
        at java.base/java.lang.reflect.Method.invoke(Method.java:580) ~[na:na]
        at org.springframework.boot.devtools.restart.RestartLauncher.run(RestartLauncher.java:50) ~[spring-boot-devtools-2.7.18.jar:2.7.18]

2026-03-12 18:37:26.854  WARN 136214 --- [  restartedMain] ConfigServletWebServerApplicationContext : Exception encountered during context initialization - cancelling refresh attempt: org.springframework.context.ApplicationContextException: Failed to start bean 'webServerStartStop'; nested exception is org.springframework.boot.web.server.PortInUseException: Port 8080 is already in use
2026-03-12 18:37:26.855  INFO 136214 --- [  restartedMain] j.LocalContainerEntityManagerFactoryBean : Closing JPA EntityManagerFactory for persistence unit 'default'
2026-03-12 18:37:26.858  INFO 136214 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Shutdown initiated...
2026-03-12 18:37:26.880  INFO 136214 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Shutdown completed.
2026-03-12 18:37:26.884  INFO 136214 --- [  restartedMain] o.apache.catalina.core.StandardService   : Stopping service [Tomcat]
2026-03-12 18:37:26.889 DEBUG 136214 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Creating new Restarter for thread Thread[#1,main,5,main]
2026-03-12 18:37:26.889 DEBUG 136214 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Immediately restarting application
2026-03-12 18:37:26.889 DEBUG 136214 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Starting application com.example.price.PriceApplication with URLs [file:/home/dhq/pro1/price/target/classes/]
2026-03-12 18:37:26.892  INFO 136214 --- [  restartedMain] ConditionEvaluationReportLoggingListener : 

Error starting ApplicationContext. To display the conditions report re-run your application with 'debug' enabled.
2026-03-12 18:37:26.906 ERROR 136214 --- [  restartedMain] o.s.b.d.LoggingFailureAnalysisReporter   : 

***************************
APPLICATION FAILED TO START
***************************

Description:

Web server failed to start. Port 8080 was already in use.

Action:

Identify and stop the process that's listening on port 8080 or configure this application to listen on another port.

dhq@DHQ000:~/pro1$ ^C

dhq@DHQ000:~/pro1$  cd /home/dhq/pro1 ; /usr/bin/env /usr/lib/jvm/java-21-openjdk-amd64/bin/java @/tmp/cp_8zsfp574w1mrtktt4grckkqii.argfile com.example.price.PriceApplication 
18:40:54.443 [Thread-0] DEBUG org.springframework.boot.devtools.restart.classloader.RestartClassLoader - Created RestartClassLoader org.springframework.boot.devtools.restart.classloader.RestartClassLoader@3efd2280

  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v2.7.18)

2026-03-12 18:40:54.702  INFO 138409 --- [  restartedMain] com.example.price.PriceApplication       : Starting PriceApplication using Java 21.0.10 on DHQ000 with PID 138409 (/home/dhq/pro1/price/target/classes started by dhq in /home/dhq/pro1)
2026-03-12 18:40:54.704  INFO 138409 --- [  restartedMain] com.example.price.PriceApplication       : No active profile set, falling back to 1 default profile: "default"
2026-03-12 18:40:54.752 DEBUG 138409 --- [  restartedMain] o.s.b.devtools.restart.ChangeableUrls    : Matching URLs for reloading : [file:/home/dhq/pro1/price/target/classes/]
2026-03-12 18:40:54.752 DEBUG 138409 --- [  restartedMain] o.s.b.d.settings.DevToolsSettings        : Included patterns for restart : []
2026-03-12 18:40:54.753 DEBUG 138409 --- [  restartedMain] o.s.b.d.settings.DevToolsSettings        : Excluded patterns for restart : [/spring-boot-starter-[\w-]+/, /spring-boot/(bin|build|out)/, /spring-boot-starter/(bin|build|out)/, /spring-boot-devtools/(bin|build|out)/, /spring-boot-actuator/(bin|build|out)/, /spring-boot-autoconfigure/(bin|build|out)/]
2026-03-12 18:40:54.753  INFO 138409 --- [  restartedMain] .e.DevToolsPropertyDefaultsPostProcessor : Devtools property defaults active! Set 'spring.devtools.add-properties' to 'false' to disable
2026-03-12 18:40:54.753  INFO 138409 --- [  restartedMain] .e.DevToolsPropertyDefaultsPostProcessor : For additional web related logging consider setting the 'logging.level.web' property to 'DEBUG'
2026-03-12 18:40:55.177  INFO 138409 --- [  restartedMain] .s.d.r.c.RepositoryConfigurationDelegate : Bootstrapping Spring Data JPA repositories in DEFAULT mode.
2026-03-12 18:40:55.219  INFO 138409 --- [  restartedMain] .s.d.r.c.RepositoryConfigurationDelegate : Finished Spring Data repository scanning in 36 ms. Found 2 JPA repository interfaces.
2026-03-12 18:40:55.667  INFO 138409 --- [  restartedMain] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat initialized with port(s): 8081 (http)
2026-03-12 18:40:55.689  INFO 138409 --- [  restartedMain] o.apache.catalina.core.StandardService   : Starting service [Tomcat]
2026-03-12 18:40:55.690  INFO 138409 --- [  restartedMain] org.apache.catalina.core.StandardEngine  : Starting Servlet engine: [Apache Tomcat/9.0.83]
2026-03-12 18:40:55.844  INFO 138409 --- [  restartedMain] org.apache.jasper.servlet.TldScanner     : At least one JAR was scanned for TLDs yet contained no TLDs. Enable debug logging for this logger for a complete list of JARs that were scanned but no TLDs were found in them. Skipping unneeded JARs during scanning can improve startup time and JSP compilation time.
2026-03-12 18:40:55.850  INFO 138409 --- [  restartedMain] o.a.c.c.C.[Tomcat].[localhost].[/]       : Initializing Spring embedded WebApplicationContext
2026-03-12 18:40:55.850  INFO 138409 --- [  restartedMain] w.s.c.ServletWebServerApplicationContext : Root WebApplicationContext: initialization completed in 1096 ms
2026-03-12 18:40:55.954  INFO 138409 --- [  restartedMain] o.hibernate.jpa.internal.util.LogHelper  : HHH000204: Processing PersistenceUnitInfo [name: default]
2026-03-12 18:40:55.993  INFO 138409 --- [  restartedMain] org.hibernate.Version                    : HHH000412: Hibernate ORM core version 5.6.15.Final
2026-03-12 18:40:56.101  INFO 138409 --- [  restartedMain] o.hibernate.annotations.common.Version   : HCANN000001: Hibernate Commons Annotations {5.1.2.Final}
2026-03-12 18:40:56.155  INFO 138409 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Starting...
2026-03-12 18:40:56.372  INFO 138409 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Start completed.
2026-03-12 18:40:56.383  INFO 138409 --- [  restartedMain] org.hibernate.dialect.Dialect            : HHH000400: Using dialect: org.hibernate.dialect.PostgreSQLDialect
2026-03-12 18:40:56.835  INFO 138409 --- [  restartedMain] o.h.e.t.j.p.i.JtaPlatformInitiator       : HHH000490: Using JtaPlatform implementation: [org.hibernate.engine.transaction.jta.platform.internal.NoJtaPlatform]
2026-03-12 18:40:56.840  INFO 138409 --- [  restartedMain] j.LocalContainerEntityManagerFactoryBean : Initialized JPA EntityManagerFactory for persistence unit 'default'
2026-03-12 18:40:56.846  WARN 138409 --- [  restartedMain] ConfigServletWebServerApplicationContext : Exception encountered during context initialization - cancelling refresh attempt: org.springframework.beans.factory.BeanCreationException: Error creating bean with name 'marketController' defined in file [/home/dhq/pro1/price/target/classes/com/example/price/controller/MarketController.class]: Instantiation of bean failed; nested exception is org.springframework.beans.BeanInstantiationException: Failed to instantiate [com.example.price.controller.MarketController]: Constructor threw exception; nested exception is java.lang.Error: Unresolved compilation problems: 
        The blank final field priceService may not have been initialized
        The blank final field productService may not have been initialized
        Cannot infer type argument(s) for <U> map(Function<? super T,? extends U>)
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method getId() is undefined for the type PriceDTO
        The method getId() is undefined for the type PriceDTO
        The method getProductName() is undefined for the type PriceDTO
        The method getMarketName() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method setUnit(String) is undefined for the type MarketPriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type PriceDTO
        The method getName() is undefined for the type ProductDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method setId(long) is undefined for the type NewsDTO
        The method setTitle(String) is undefined for the type NewsDTO
        The method setImageUrl(String) is undefined for the type NewsDTO
        The method setSummary(String) is undefined for the type NewsDTO
        The method setPublishTime(String) is undefined for the type NewsDTO
        The method setLink(String) is undefined for the type NewsDTO

2026-03-12 18:40:56.847  INFO 138409 --- [  restartedMain] j.LocalContainerEntityManagerFactoryBean : Closing JPA EntityManagerFactory for persistence unit 'default'
2026-03-12 18:40:56.856  INFO 138409 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Shutdown initiated...
2026-03-12 18:40:56.872  INFO 138409 --- [  restartedMain] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Shutdown completed.
2026-03-12 18:40:56.874  INFO 138409 --- [  restartedMain] o.apache.catalina.core.StandardService   : Stopping service [Tomcat]
2026-03-12 18:40:56.878 DEBUG 138409 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Creating new Restarter for thread Thread[#1,main,5,main]
2026-03-12 18:40:56.878 DEBUG 138409 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Immediately restarting application
2026-03-12 18:40:56.878 DEBUG 138409 --- [  restartedMain] o.s.boot.devtools.restart.Restarter      : Starting application com.example.price.PriceApplication with URLs [file:/home/dhq/pro1/price/target/classes/]
2026-03-12 18:40:56.882  INFO 138409 --- [  restartedMain] ConditionEvaluationReportLoggingListener : 

Error starting ApplicationContext. To display the conditions report re-run your application with 'debug' enabled.
2026-03-12 18:40:56.899 ERROR 138409 --- [  restartedMain] o.s.boot.SpringApplication               : Application run failed

org.springframework.beans.factory.BeanCreationException: Error creating bean with name 'marketController' defined in file [/home/dhq/pro1/price/target/classes/com/example/price/controller/MarketController.class]: Instantiation of bean failed; nested exception is org.springframework.beans.BeanInstantiationException: Failed to instantiate [com.example.price.controller.MarketController]: Constructor threw exception; nested exception is java.lang.Error: Unresolved compilation problems: 
        The blank final field priceService may not have been initialized
        The blank final field productService may not have been initialized
        Cannot infer type argument(s) for <U> map(Function<? super T,? extends U>)
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method getId() is undefined for the type PriceDTO
        The method getId() is undefined for the type PriceDTO
        The method getProductName() is undefined for the type PriceDTO
        The method getMarketName() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method setUnit(String) is undefined for the type MarketPriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type PriceDTO
        The method getName() is undefined for the type ProductDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method setId(long) is undefined for the type NewsDTO
        The method setTitle(String) is undefined for the type NewsDTO
        The method setImageUrl(String) is undefined for the type NewsDTO
        The method setSummary(String) is undefined for the type NewsDTO
        The method setPublishTime(String) is undefined for the type NewsDTO
        The method setLink(String) is undefined for the type NewsDTO

        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.instantiateBean(AbstractAutowireCapableBeanFactory.java:1334) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.createBeanInstance(AbstractAutowireCapableBeanFactory.java:1232) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.doCreateBean(AbstractAutowireCapableBeanFactory.java:582) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.createBean(AbstractAutowireCapableBeanFactory.java:542) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.lambda$doGetBean$0(AbstractBeanFactory.java:335) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.DefaultSingletonBeanRegistry.getSingleton(DefaultSingletonBeanRegistry.java:234) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.doGetBean(AbstractBeanFactory.java:333) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractBeanFactory.getBean(AbstractBeanFactory.java:208) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.DefaultListableBeanFactory.preInstantiateSingletons(DefaultListableBeanFactory.java:955) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.context.support.AbstractApplicationContext.finishBeanFactoryInitialization(AbstractApplicationContext.java:929) ~[spring-context-5.3.31.jar:5.3.31]
        at org.springframework.context.support.AbstractApplicationContext.refresh(AbstractApplicationContext.java:591) ~[spring-context-5.3.31.jar:5.3.31]
        at org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext.refresh(ServletWebServerApplicationContext.java:147) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.refresh(SpringApplication.java:732) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.refreshContext(SpringApplication.java:409) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:308) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:1300) ~[spring-boot-2.7.18.jar:2.7.18]
        at org.springframework.boot.SpringApplication.run(SpringApplication.java:1289) ~[spring-boot-2.7.18.jar:2.7.18]
        at com.example.price.PriceApplication.main(PriceApplication.java:10) ~[classes/:na]
        at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103) ~[na:na]
        at java.base/java.lang.reflect.Method.invoke(Method.java:580) ~[na:na]
        at org.springframework.boot.devtools.restart.RestartLauncher.run(RestartLauncher.java:50) ~[spring-boot-devtools-2.7.18.jar:2.7.18]
Caused by: org.springframework.beans.BeanInstantiationException: Failed to instantiate [com.example.price.controller.MarketController]: Constructor threw exception; nested exception is java.lang.Error: Unresolved compilation problems: 
        The blank final field priceService may not have been initialized
        The blank final field productService may not have been initialized
        Cannot infer type argument(s) for <U> map(Function<? super T,? extends U>)
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method getId() is undefined for the type PriceDTO
        The method getId() is undefined for the type PriceDTO
        The method getProductName() is undefined for the type PriceDTO
        The method getMarketName() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method setUnit(String) is undefined for the type MarketPriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type PriceDTO
        The method getName() is undefined for the type ProductDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method setId(long) is undefined for the type NewsDTO
        The method setTitle(String) is undefined for the type NewsDTO
        The method setImageUrl(String) is undefined for the type NewsDTO
        The method setSummary(String) is undefined for the type NewsDTO
        The method setPublishTime(String) is undefined for the type NewsDTO
        The method setLink(String) is undefined for the type NewsDTO

        at org.springframework.beans.BeanUtils.instantiateClass(BeanUtils.java:226) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.SimpleInstantiationStrategy.instantiate(SimpleInstantiationStrategy.java:87) ~[spring-beans-5.3.31.jar:5.3.31]
        at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.instantiateBean(AbstractAutowireCapableBeanFactory.java:1326) ~[spring-beans-5.3.31.jar:5.3.31]
        ... 20 common frames omitted
Caused by: java.lang.Error: Unresolved compilation problems: 
        The blank final field priceService may not have been initialized
        The blank final field productService may not have been initialized
        Cannot infer type argument(s) for <U> map(Function<? super T,? extends U>)
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method getId() is undefined for the type PriceDTO
        The method getId() is undefined for the type PriceDTO
        The method getProductName() is undefined for the type PriceDTO
        The method getMarketName() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method getPrice() is undefined for the type PriceDTO
        The method setUnit(String) is undefined for the type MarketPriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method getRecordDate() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method getCreatedAt() is undefined for the type PriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTime(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setTrend(String) is undefined for the type MarketPriceDTO
        The method setTrendValue(String) is undefined for the type MarketPriceDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type PriceDTO
        The method getName() is undefined for the type ProductDTO
        The method setProductId(long) is undefined for the type MarketPriceDTO
        The method getProductId() is undefined for the type ProductDTO
        The method setId(long) is undefined for the type NewsDTO
        The method setTitle(String) is undefined for the type NewsDTO
        The method setImageUrl(String) is undefined for the type NewsDTO
        The method setSummary(String) is undefined for the type NewsDTO
        The method setPublishTime(String) is undefined for the type NewsDTO
        The method setLink(String) is undefined for the type NewsDTO

        at com.example.price.controller.MarketController.<init>(MarketController.java:22) ~[classes/:na]
        at java.base/jdk.internal.reflect.DirectConstructorHandleAccessor.newInstance(DirectConstructorHandleAccessor.java:62) ~[na:na]
        at java.base/java.lang.reflect.Constructor.newInstanceWithCaller(Constructor.java:502) ~[na:na]
        at java.base/java.lang.reflect.Constructor.newInstance(Constructor.java:486) ~[na:na]
        at org.springframework.beans.BeanUtils.instantiateClass(BeanUtils.java:213) ~[spring-beans-5.3.31.jar:5.3.31]
        ... 22 common frames omitted

dhq@DHQ000:~/pro1$ 