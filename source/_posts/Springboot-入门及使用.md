---
title: "Springboot-入门及使用"
date: 2022-06-22
categories:
- Springboot
tags:
- Springboot
- Elasticsearch
- "mybatis-plus"
- redis
- mapstruct
- flywal
- "sa-token"
cover: /medias/featureimages/6.jpg
---

# Springboot入门及使用

------------------------------------------------------------------------

# 一、Springboot 简介

## 1.1 原有Spring优缺点分析

### 1.1.1 Spring的优点分析

Spring是Java企业版（Java Enterprise Edition，JEE，也称J2EE）的轻量级代替品。无需开发重量级的Enterprise JavaBean（EJB），Spring为企业级Java开发提供了一种相对简单的方法，通过依赖注入和面向切面编程，用简单的Java对象（Plain Old Java Object，POJO）实现了EJB的功能。

### 1.1.2 Spring的缺点分析

虽然Spring的组件代码是轻量级的，但它的配置却是重量级的。一开始，Spring用XML配置，而且是很多XML配置。Spring 2.5引入了基于注解的组件扫描，这消除了大量针对应用程序自身组件的显式XML配置。Spring 3.0引入了基于Java的配置，这是一种类型安全的可重构配置方式，可以代替XML。

所有这些配置都代表了开发时的损耗。因为在思考Spring特性配置和解决业务问题之间需要进行思维切换，所以编写配置挤占了编写应用程序逻辑的时间。和所有框架一样，Spring实用，但与此同时它要求的回报也不少。

除此之外，项目的依赖管理也是一件耗时耗力的事情。在环境搭建时，需要分析要导入哪些库的坐标，而且还需要分析导入与之有依赖关系的其他库的坐标，一旦选错了依赖的版本，随之而来的不兼容问题就会严重阻碍项目的开发进度。

## 1.2 Springboot的概述

### 1.2.1 Springboot解决上述Spring的缺点

Springboot对上述Spring的缺点进行的改善和优化，基于约定优于配置的思想，可以让开发人员不必在配置与逻辑业务之间进行思维的切换，全身心的投入到逻辑业务的代码编写中，从而大大提高了开发的效率，一定程度上缩短了项目周期。

### 1.2.2 Springboot的特点

-   为基于Spring的开发提供更快的入门体验
-   开箱即用，没有代码生成，也无需XML配置。同时也可以修改默认值来满足特定的需求
-   提供了一些大型项目中常见的非功能性特性，如嵌入式服务器、安全、指标，健康检测、外部配置等
-   Springboot不是对Spring功能上的增强，而是提供了一种快速使用Spring的方式

### 1.2.3 Springboot的核心功能

-   起步依赖

起步依赖本质上是一个Maven项目对象模型（Project Object Model，POM），定义了对其他库的传递依赖，这些东西加在一起即支持某项功能。

简单的说，起步依赖就是将具备某种功能的坐标打包到一起，并提供一些默认的功能。

-   自动配置

Spring Boot的自动配置是一个运行时（更准确地说，是应用程序启动时）的过程，考虑了众多因素，才决定Spring配置应该用哪个，不该用哪个。该过程是Spring自动完成的。

# 二、 Springboot 快速入门

## 2.1 代码实现

### 2.1.1 创建Maven工程

使用idea工具创建一个maven工程，该工程为普通的java工程即可

![image-20220601090250685](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601090250685.png)

选择maven 项目

![image-20220601090321383](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601090321383.png)

填写项目名、选择项目的路径，即可完成创建。

![image-20220601090610353](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601090610353.png)

项目的初始文件夹结构：

![image-20220601092803636](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601092803636.png)

### 2.1.2 添加Springboot的起步依赖

Springboot要求，项目要继承Springboot的起步依赖spring-boot-starter-parent （此次的最新版的2.7 可能会有很多问题 。哈哈哈！)

``` markup
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>2.7.0</version>     
    <relativePath/> <!-- lookup parent from repository -->
</parent>
```

Springboot要集成SpringMVC进行Controller的开发，所以项目要导入web的启动依赖

``` markup
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
</dependencies>
```

### 2.1.3 编写Springboot引导类

要通过Springboot提供的引导类起步Springboot才可以进行访问

``` java
package org.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringbootApplication;

/**
 * @author 成大事
 * @since 2022/6/1 10:13
 */
@SpringbootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

注意：Springboot的启动类名是项目名+Applicaiton（路径也要注意）

![image-20220601101445973](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601101445973.png)

### 2.1.4 编写Controller

在引导类DemoApplication同级包或者==子级包==中创建TestController（我个人建议在子级包）

``` java
package org.example.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 * @author 成大事
 * @since 2022/6/1 10:17
 */
@Controller
public class TestController {

    @GetMapping("/hello")
    @ResponseBody
    public String test(){
        return "hello world";
    }
}
```

如图所示：

![image-20220601101952041](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601101952041.png)

### 2.1.5 测试

执行Springboot起步类的主方法，通过测试

通过日志发现，Tomcat started on port(s): 8080 (http) with context path ‘’

![image-20220601111708293](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601111708293.png)

tomcat已经起步，端口监听8080，web应用的虚拟工程名称为空

打开浏览器访问url地址为：<http://localhost:8080/hello>  
![image-20220601111844496](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601111844496.png)

## 2.2 快速入门解析

### 2.2.2 Springboot代码解析

-   @SpringbootApplication：标注Springboot的启动类，该注解具备多种功
-   SpringApplication.run(DemoApplication.class) 代表运行Springboot的启动类，参数为Springboot启动类的字节码对象

### 2.2.3 Springboot工程热部署

我们在开发中反复修改类、页面等资源，每次修改后都是需要重新启动才生效，这样每次启动都很麻烦，浪费了大量的时间，我们可以在修改代码后不重启就能生效，在 pom.xml 中添加如下配置就可以实现这样的功能，我们称之为热部署。

``` markup
<!--热部署配置-->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
</dependency>
注意：IDEA进行Springboot热部署失败原因
```

出现这种情况，并不是热部署配置问题，其根本原因是因为Intellij IEDA默认情况下不会自动编译，需要对IDEA进行自动编译的设置，如下：

![image-20220601112116055](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601112116055.png)

然后 Shift+Ctrl+Alt+/，选择Registry

![image-20220601112220915](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601112220915.png)

### 2.2.4 使用idea快速创建Springboot项目

新建Springboot项目：

![image-20220601112942646](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601112942646.png)

选择Springboot的版本和项目所需要的依赖：

![image-20220601113740484](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601113740484.png)

目录层级：

![image-20220601113841261](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601113841261.png)

通过idea快速创建的Springboot项目的pom.xml中已经导入了我们选择的web的起步依赖的坐标

``` markup
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>2.7.0</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.example</groupId>
    <artifactId>demo</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>demo</name>
    <description>demo</description>
    <properties>
        <java.version>1.8</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>

</project>
```

可以使用快速入门的方式创建Controller进行访问，此处不再赘述

# 三、Springboot原理分析

## 3.1 起步依赖原理分析

## 3.1.1 分析spring-boot-starter-parent

按住Ctrl点击pom.xml中的spring-boot-starter-parent，跳转到了spring-boot-starter-parent的pom.xml，xml配置如下（只摘抄了部分重点配置）：

``` markup
<parent>
   <groupId>org.springframework.boot</groupId>
   <artifactId>spring-boot-dependencies</artifactId>
   <version>2.7.0</version>
 </parent>
 <artifactId>spring-boot-starter-parent</artifactId>
 <packaging>pom</packaging>
 <name>spring-boot-starter-parent</name>
 <description>Parent pom providing dependency and plugin management for applications built with Maven</description>
 <properties>
   <java.version>1.8</java.version>
   <resource.delimiter>@</resource.delimiter>
   <maven.compiler.source>${java.version}</maven.compiler.source>
   <maven.compiler.target>${java.version}</maven.compiler.target>
   <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
   <project.reporting.outputEncoding>UTF-8</project.reporting.outputEncoding>
 </properties>
```

按住Ctrl点击pom.xml中的spring-boot-starter-dependencies，跳转到了spring-boot-starter-dependencies的pom.xml，xml配置如下（只摘抄了部分重点配置）：

``` markup
 <properties>
    <activemq.version>5.36.5</activemq.version>
    <antlr2.version>2.7.7</antlr2.version>
    <appengine-sdk.version>1.9.96</appengine-sdk.version>
    <artemis.version>2.19.1</artemis.version>
    <aspectj.version>1.9.7</aspectj.version>
    <assertj.version>3.22.0</assertj.version>
    <atomikos.version>4.0.6</atomikos.version>
    <awaitility.version>4.2.0</awaitility.version>
    <build-helper-maven-plugin.version>3.3.0</build-helper-maven-plugin.version>
    <byte-buddy.version>1.12.10</byte-buddy.version>
    <cache2k.version>2.6.1.Final</cache2k.version>
    <caffeine.version>2.9.3</caffeine.version>
    <cassandra-driver.version>4.14.1</cassandra-driver.version>
    <classmate.version>1.5.3</classmate.version>
     ... ... ...
</properties>
<dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-amqp</artifactId>
        <version>${activemq.version}</version>
      </dependency>
      <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-blueprint</artifactId>
        <version>${activemq.version}</version>
      </dependency>
      <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-broker</artifactId>
        <version>${activemq.version}</version>
      </dependency>
      <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-camel</artifactId>
        <version>${activemq.version}</version>
      </dependency>
      <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-client</artifactId>
        <version>${activemq.version}</version>
      </dependency>
      ... ... ...
  </dependencies>
```

从上面的spring-boot-starter-dependencies的pom.xml中我们可以发现，==一部分坐标的版本==、==依赖管理==、==插件管理已经定义好==，所以我们的Springboot工程继承spring-boot-starter-parent后==已经具备版本锁定等配置了==。所以==起步依赖的作用就是进行依赖的传递==。

### 3.1.2 分析spring-boot-starter-web

按住Ctrl点击pom.xml中的spring-boot-starter-web，跳转到了spring-boot-starter-web的pom.xml，xml配置如下（只摘抄了部分重点配置）：

``` markup
<?xml version="1.0" encoding="UTF-8"?>
<project xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd" xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <!-- This module was also published with a richer model, Gradle metadata,  -->
  <!-- which should be used instead. Do not delete the following line which  -->
  <!-- is to indicate to Gradle or any Gradle module metadata file consumer  -->
  <!-- that they should prefer consuming it instead. -->
  <!-- do_not_remove: published-with-gradle-metadata -->
  <modelVersion>4.0.0</modelVersion>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
  <version>2.7.0</version>
  <name>spring-boot-starter-web</name>
  <description>Starter for building web, including RESTful, applications using Spring MVC. Uses Tomcat as the default embedded container</description>
  <url>https://spring.io/projects/spring-boot</url>
  <organization>
    <name>Pivotal Software, Inc.</name>
    <url>https://spring.io</url>
  </organization>
  <licenses>
    <license>
      <name>Apache License, Version 2.0</name>
      <url>https://www.apache.org/licenses/LICENSE-2.0</url>
    </license>
  </licenses>
  <developers>
    <developer>
      <name>Pivotal</name>
      <email>info@pivotal.io</email>
      <organization>Pivotal Software, Inc.</organization>
      <organizationUrl>https://www.spring.io</organizationUrl>
    </developer>
  </developers>
  <scm>
    <connection>scm:git:git://github.com/spring-projects/spring-boot.git</connection>
    <developerConnection>scm:git:ssh://git@github.com/spring-projects/spring-boot.git</developerConnection>
    <url>https://github.com/spring-projects/spring-boot</url>
  </scm>
  <issueManagement>
    <system>GitHub</system>
    <url>https://github.com/spring-projects/spring-boot/issues</url>
  </issueManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter</artifactId>
      <version>2.7.0</version>
      <scope>compile</scope>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-json</artifactId>
      <version>2.7.0</version>
      <scope>compile</scope>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-tomcat</artifactId>
      <version>2.7.0</version>
      <scope>compile</scope>
    </dependency>
    <dependency>
      <groupId>org.springframework</groupId>
      <artifactId>spring-web</artifactId>
      <version>5.3.20</version>
      <scope>compile</scope>
    </dependency>
    <dependency>
      <groupId>org.springframework</groupId>
      <artifactId>spring-webmvc</artifactId>
      <version>5.3.20</version>
      <scope>compile</scope>
    </dependency>
  </dependencies>
</project>
```

从上面的spring-boot-starter-web的pom.xml中我们可以发现，spring-boot-starter-web就是**将web开发要使用的spring-web、spring-webmvc等坐标进行了“打包”，**这样我们的工程只要引入spring-boot-starter-web起步依赖的坐标就可以进行web开发了，同样体现了依赖传递的作用。

## 3.2 自动配置原理解析

按住Ctrl点击查看启动类MySpringbootApplication上的注解@SpringbootApplication

``` java
@SpringbootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

注解@SpringbootApplication的源码

``` java
//
// Source code recreated from a .class file by IntelliJ IDEA
// (powered by FernFlower decompiler)
//
@Target({ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Inherited
@SpringbootConfiguration
@EnableAutoConfiguration
@ComponentScan(
    excludeFilters = {@Filter(
    type = FilterType.CUSTOM,
    classes = {TypeExcludeFilter.class}
), @Filter(
    type = FilterType.CUSTOM,
    classes = {AutoConfigurationExcludeFilter.class}
)}
)
public @interface SpringbootApplication {
    @AliasFor(
        annotation = EnableAutoConfiguration.class
    )
    Class<?>[] exclude() default {};

    @AliasFor(
        annotation = EnableAutoConfiguration.class
    )
    String[] excludeName() default {};
    ... ... ...
}
```

其中，

@SpringbootConfiguration：等同与@Configuration，既标注该类是Spring的一个配置类

@EnableAutoConfiguration：Springboot自动配置功能开启

按住Ctrl点击查看注解@EnableAutoConfiguration

``` java
@Target({ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Inherited
@AutoConfigurationPackage
@Import({AutoConfigurationImportSelector.class})
public @interface EnableAutoConfiguration {
    String ENABLED_OVERRIDE_PROPERTY = "spring.boot.enableautoconfiguration";

    Class<?>[] exclude() default {};

    String[] excludeName() default {};
}
```

其中，@Import(AutoConfigurationImportSelector.class) 导入了AutoConfigurationImportSelector类

按住Ctrl点击查看AutoConfigurationImportSelector源码

``` java
public String[] selectImports(AnnotationMetadata annotationMetadata) {
        ... ... ...
        List<String> configurations = getCandidateConfigurations(annotationMetadata,
                                                                   attributes);
        configurations = removeDuplicates(configurations);
        Set<String> exclusions = getExclusions(annotationMetadata, attributes);
        checkExcludedClasses(configurations, exclusions);
        configurations.removeAll(exclusions);
        configurations = filter(configurations, autoConfigurationMetadata);
        fireAutoConfigurationImportEvents(configurations, exclusions);
        return StringUtils.toStringArray(configurations);
}

protected List<String> getCandidateConfigurations(AnnotationMetadata metadata,
            AnnotationAttributes attributes) {
        List<String> configurations = SpringFactoriesLoader.loadFactoryNames(
                getSpringFactoriesLoaderFactoryClass(), getBeanClassLoader());
        
        return configurations;
}
```

其中，SpringFactoriesLoader.loadFactoryNames 方法的作用就是从META-INF/spring.factories文件中读取指定类对应的类名称列表

spring.factories 文件中有关自动配置的配置信息如下：

``` java
... ... ...

org.springframework.boot.autoconfigure.web.reactive.function.client.WebClientAutoConfiguration,\
org.springframework.boot.autoconfigure.web.servlet.DispatcherServletAutoConfiguration,\
org.springframework.boot.autoconfigure.web.servlet.ServletWebServerFactoryAutoConfiguration,\
org.springframework.boot.autoconfigure.web.servlet.error.ErrorMvcAutoConfiguration,\
org.springframework.boot.autoconfigure.web.servlet.HttpEncodingAutoConfiguration,\
org.springframework.boot.autoconfigure.web.servlet.MultipartAutoConfiguration,\

... ... ...
```

上面配置文件存在大量的以Configuration为结尾的类名称，这些类就是存有自动配置信息的类，而SpringApplication在获取这些类名后再加载

我们以ServletWebServerFactoryAutoConfiguration为例来分析源码：

``` java
@Configuration
@AutoConfigureOrder(Ordered.HIGHEST_PRECEDENCE)
@ConditionalOnClass(ServletRequest.class)
@ConditionalOnWebApplication(type = Type.SERVLET)
@EnableConfigurationProperties(ServerProperties.class)
@Import({ ServletWebServerFactoryAutoConfiguration.BeanPostProcessorsRegistrar.class,
        ServletWebServerFactoryConfiguration.EmbeddedTomcat.class,
        ServletWebServerFactoryConfiguration.EmbeddedJetty.class,
        ServletWebServerFactoryConfiguration.EmbeddedUndertow.class })
public class ServletWebServerFactoryAutoConfiguration {
    ... ... ...
}
```

其中，

@EnableConfigurationProperties(ServerProperties.class) 代表加载ServerProperties服务器配置属性类

进入ServerProperties.class源码如下：

``` java
@ConfigurationProperties(prefix = "server", ignoreUnknownFields = true)
public class ServerProperties {

    /**
     * Server HTTP port.
     */
    private Integer port;

    /**
     * Network address to which the server should bind.
     */
    private InetAddress address;
  
    ... ... ...
  
}
```

其中，

prefix = “server” 表示Springboot配置文件中的前缀，Springboot会将配置文件中以server开始的属性映射到该类的字段中。映射关系如下：

![image-20220601121044096](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601121044096.png)

# 四、Springboot的配置文件

## 4.1 Springboot配置文件类型

### 4.1.1 Springboot配置文件类型和作用

Springboot是基于约定的，所以很多配置都有默认值，但**如果想使用自己的配置替换默认配置的话，就可以使用application.properties或者application.yml（application.yaml）进行配置。**

Springboot**默认会从Resources目录下加载application.properties或application.yml（application.yaml）文件**

其中，application.[properties](Springboot-入门及使用/https://so.csdn.net/so/search?q=properties&spm=1001.2101.3001.7020)文件是键值对类型的文件，之前一直在使用，所以此处不在对properties文件的格式进行阐述。除了properties文件外，Springboot还可以使用yml文件进行配置，下面对yml文件进行讲解。

### 4.1.2 application.yml配置文件

#### 4.1.2.1 yml配置文件简介

YML文件格式是YAML (YAML Aint Markup Language)编写的文件格式，YAML是一种直观的能够被电脑识别的的**数据序列化格式**，并且容易被人类阅读，容易和脚本语言交互的，可以被支持YAML库的不同的编程语言程序导入，比如： C/C++, Ruby, Python, Java, Perl, C\#, PHP等。YML文件是**以数据为核心的**，比传统的xml方式更加简洁。

YML文件的**扩展名可以使用.yml或者.yaml**。

#### 4.1.2.2 yml配置文件的语法

##### 4.1.2.2.1 配置普通数据

-   语法： key: value

-   示例代码：

-   \`\`\`yaml  
    name: haohao

    ``` none
    - 注意：value之前有一个空格

    ##### 4.1.2.2.2 配置对象数据

    - 语法：

      key:
    ```

    key1: value1

    key2: value2

    ``` none
      或者：

      key: {key1: value1,key2: value2}

    - 示例代码：

    - ```yaml
      person:
        name: haohao
        age: 31
        addr: beijing
      
      #或者
      
      person: {name: haohao,age: 31,addr: beijing}
      12345678
    ```

-   注意：key1前面的空格个数不限定，在yml语法中，相同缩进代表同一个级别

##### 4.1.2.2.2 配置Map数据

同上面的对象写法

##### 4.1.2.2.3 配置数组（List、Set）数据

-   语法：

    key:

    ``` none
    - value1

         - value2
    ```

    或者：

    key: \[value1,value2\]

-   示例代码：

-   \`\`\`yaml  
    city:

    -   beijing
    -   tianjin
    -   shanghai
    -   chongqing

    # 或者

    city: \[beijing,tianjin,shanghai,chongqing\]

    # 集合中的元素是对象形式

    student:

    -   name: zhangsan  
        age: 18  
        score: 100

    -   name: lisi  
        age: 28  
        score: 88

    -   name: wangwu

        age: 38

        score: 90

        123456789101112131415161718192021

        ``` none
        - 注意：value1与之间的 - 之间存在一个空格

        ### 4.1.3 Springboot配置信息的查询

        上面提及过，Springboot的配置文件，主要的目的就是对配置信息进行修改的，但在配置时的key从哪里去查询呢？我们可以查阅Springboot的官方文档

        文档URL：https://docs.spring.io/spring-boot/docs/2.7.0/reference/htmlsingle/#common-application-properties

        常用的配置摘抄如下：

        ```properties
        # QUARTZ SCHEDULER (QuartzProperties)
        spring.quartz.jdbc.initialize-schema=embedded # Database schema initialization mode.
        spring.quartz.jdbc.schema=classpath:org/quartz/impl/jdbcjobstore/tables_@@platform@@.sql # Path to the SQL file to use to initialize the database schema.
        spring.quartz.job-store-type=memory # Quartz job store type.
        spring.quartz.properties.*= # Additional Quartz Scheduler properties.

        # ----------------------------------------
        # WEB PROPERTIES
        # ----------------------------------------

        # EMBEDDED SERVER CONFIGURATION (ServerProperties)
        server.port=8080 # Server HTTP port.
        server.servlet.context-path= # Context path of the application.
        server.servlet.path=/ # Path of the main dispatcher servlet.

        # HTTP encoding (HttpEncodingProperties)
        spring.http.encoding.charset=UTF-8 # Charset of HTTP requests and responses. Added to the "Content-Type" header if not set explicitly.

        # JACKSON (JacksonProperties)
        spring.jackson.date-format= # Date format string or a fully-qualified date format class name. For instance, `yyyy-MM-dd HH:mm:ss`.

        # SPRING MVC (WebMvcProperties)
        spring.mvc.servlet.load-on-startup=-1 # Load on startup priority of the dispatcher servlet.
        spring.mvc.static-path-pattern=/** # Path pattern used for static resources.
        spring.mvc.view.prefix= # Spring MVC view prefix.
        spring.mvc.view.suffix= # Spring MVC view suffix.

        # DATASOURCE (DataSourceAutoConfiguration & DataSourceProperties)
        spring.datasource.driver-class-name= # Fully qualified name of the JDBC driver. Auto-detected based on the URL by default.
        spring.datasource.password= # Login password of the database.
        spring.datasource.url= # JDBC URL of the database.
        spring.datasource.username= # Login username of the database.

        # JEST (Elasticsearch HTTP client) (JestProperties)
        spring.elasticsearch.jest.password= # Login password.
        spring.elasticsearch.jest.proxy.host= # Proxy host the HTTP client should use.
        spring.elasticsearch.jest.proxy.port= # Proxy port the HTTP client should use.
        spring.elasticsearch.jest.read-timeout=3s # Read timeout.
        spring.elasticsearch.jest.username= # Login username.

        12345678910111213141516171819202122232425262728293031323334353637383940
        ```

我们可以通过配置application.poperties 或者 application.yml 来修改Springboot的默认配置

例如：

application.properties文件

``` properties
server.port=8888
server.servlet.context-path=demo
```

application.yml文件

``` yaml
server:
  port: 8888
  servlet:
    context-path: /demo
```

## 4.2 配置文件与配置类的属性映射方式

### 4.2.1 使用注解@Value映射

我们可以通过@Value注解将配置文件中的值映射到一个Spring管理的Bean的字段上

例如：

application.properties配置如下：

``` properties
person:
  name: zhangsan
  age: 18
```

或者，application.yml配置如下：

``` yaml
person:
  name: zhangsan
  age: 18
```

实体Bean代码如下：

``` java
@Controller
public class QuickStartController {

    @Value("${person.name}")
    private String name;
    @Value("${person.age}")
    private Integer age;

    @RequestMapping("/quick")
    @ResponseBody
    public String quick(){
        return "Springboot 访问成功! name="+name+",age="+age;
    }

}
```

浏览器访问地址：<http://localhost:8080/quick> 结果如下：

![image-20220601122242664](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601122242664.png)

### 4.2.2 使用注解@ConfigurationProperties映射

通过注解@ConfigurationProperties(prefix=“配置文件中的key的前缀”)可以将配置文件中的配置自动与实体进行映射

application.properties配置如下：

``` properties
person:
  name: zhangsan
  age: 18
```

或者，application.yml配置如下：

``` yaml
person:
  name: zhangsan
  age: 18
```

实体Bean代码如下：

``` java
@Controller
@ConfigurationProperties(prefix = "person")
public class QuickStartController {

    private String name;
    private Integer age;

    @RequestMapping("/quick")
    @ResponseBody
    public String quick(){
        return "Springboot 访问成功! name="+name+",age="+age;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setAge(Integer age) {
        this.age = age;
    }
}
```

浏览器访问地址：<http://localhost:8080/quick> 结果相同

注意：使用@ConfigurationProperties方式可以进行配置文件与实体字段的自动映射，但需要字段必须提供set方法才可以，而使用@Value注解修饰的字段不需要提供set方法

# 五、Springboot整合其他技术

## 5.1 Springboot整合swagger

### 5.1.1 添加swagger的依赖

swagger

``` markup
<!-- https://mvnrepository.com/artifact/com.github.xiaoymin/knife4j-spring-boot-starter -->
<dependency>
    <groupId>com.github.xiaoymin</groupId>
    <artifactId>knife4j-spring-boot-starter</artifactId>
    <version>3.0.3</version>
</dependency>
```

### 5.1.2 添加SwaggerConfig的配置类

``` java
import com.fasterxml.classmate.TypeResolver;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.core.env.Profiles;
import springfox.documentation.builders.RequestHandlerSelectors;
import springfox.documentation.service.ApiInfo;
import springfox.documentation.service.Contact;
import springfox.documentation.spi.DocumentationType;
import springfox.documentation.spring.web.plugins.Docket;
import springfox.documentation.swagger2.annotations.EnableSwagger2;

import java.util.ArrayList;

@Configuration
@EnableSwagger2   //开启swagger2
public class SwaggerConfig {

    @Autowired
    private Environment environment;

    @Autowired
    private TypeResolver typeResolver;

    //配置swagger的Docker的bean实例
    @Bean
    public Docket docket() {

        // 设置显示的swagger环境信息
        Profiles profiles = Profiles.of("dev");

        // 判断是否处在自己设定的环境当中
        boolean flag = environment.acceptsProfiles(profiles);

        return new Docket(DocumentationType.SWAGGER_2)
                .apiInfo(apiInfo())
                .enable(flag)
//                .enable(flag)   //enable 是否启动swagger，如果为false，则swagger不能浏览器中访问
                .select()
                //RequestHandlerSelectors  配置要扫描接口的方式
                //basePackage :指定的包
                //any(） :扫描全部
                //none :都不扫描
                //withClassAnnotation :扫描类上的注解  参数是一个注解的反射对象
                //withMethodAnnotation :扫描类上的注解
                .apis(RequestHandlerSelectors.basePackage("com.changshun.nongxinggang.controller"))
                //path()  过滤什么路径
//                .paths(PathSelectors.ant("/swagger"))
                .build();
//                .additionalModels(typeResolver.resolve(TAdmin.class),typeResolver.resolve(TOrder.class),typeResolver.resolve(TShop.class),typeResolver.resolve(TUser.class));
    }

    //配置swagger 信息 = info
    private ApiInfo apiInfo() {
        //作者信息
        //作者信息
        springfox.documentation.service.Contact contact = new Contact("名称", "ip地址啊", "邮箱啊");
        return new ApiInfo("****api文档",
                "**",
                "1.0",       //版本
                "urn:tos",
                contact,
                "Apache 2.0",
                "http://www.apache.org/licenses/LICENSE-2.0",
                new ArrayList());
    }
}
```

到此swagger的集成就差不多了。剩下的都可以参考swagger的一些注解。

可以参考这几篇文章：

> <https://blog.csdn.net/wyb880501/article/details/79576784>

## 5.2 Springboot整合druid数据源

> ava程序很大一部分要操作数据库，为了提高性能操作数据库的时候，又不得不使用数据库连接池。 Druid 是阿里巴巴开源平台上一个数据库连接池实现，结合了 C3P0、DBCP 等 DB 池的优点，同时加入了日志监控。 Druid 可以很好的监控 DB 池连接和 SQL 的执行情况，天生就是针对监控而生的 DB 连接池。

Druid连接池是阿里巴巴内部唯一使用的连接池，内置强大的监控功能，监控特性不影响性能。功能强大，能防SQL注入，内置Loging能诊断Hack应用行为。，在内部数据库相关中间件TDDL/DRDS 都内置使用强依赖了Druid连接池，经过阿里内部数千上万的系统大规模验证，经过历年双十一超大规模并发验证。  
Spring Boot 2.0 以上默认使用 Hikari 数据源，可以说 Hikari 与 Driud 都是当前 Java Web 上最优秀的数据源。

-   稳定性特性，阿里巴巴的业务验证
-   完备的监控信息，快速诊断系统的瓶颈
-   内置了WallFilter 提供防SQL注入功能

#### 5.2.1 引入druid 的依赖

``` markup
<!--druid 的依赖-->
<dependency>
    <groupId>com.alibaba</groupId>
    <artifactId>druid</artifactId>
    <version>1.2.8</version>
</dependency>
```

#### 5.2.2 切换默认的数据源

``` yaml
spring:
  datasource:
    username: root               #数据库的用户名
    password: mysql729           #数据库的密码
    url: jdbc:mysql://localhost:3306/demo?useUnicode=true&characterEncoding=utf-8&useSSL=true&serverTimezone=Asia/Shanghai   #url
    driver-class-name: com.mysql.cj.jdbc.Driver             #数据库的驱动
    type: com.alibaba.druid.pool.DruidDataSource
```

配置完成后，重新启动项目，通过测试类DataSource可以看到数据源已经切换成功

``` java
@SpringbootTest
class DemoApplicationTests {

    @Resource
    private DataSource dataSource;

    @Test
    void contextLoads() {
        System.out.println(dataSource.getClass());
    }

}
```

查看输出：

![image-20220601155816210](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601155816210.png)

#### 5.2.3 修改数据源相关配置

``` yaml
spring:
  datasource:
    username: root               #数据库的用户名
    password: mysql729           #数据库的密码
    url: jdbc:mysql://localhost:3306/demo?useUnicode=true&characterEncoding=utf-8&useSSL=true&serverTimezone=Asia/Shanghai   #url
    driver-class-name: com.mysql.cj.jdbc.Driver             #数据库的驱动
    type: com.alibaba.druid.pool.DruidDataSource
    # 初始化时建立物理连接的个数
    initialSize: 5
    # 最小连接池数量
    minIdle: 5
    # 最大连接池数量
    maxActive: 201
    # 获取连接时最大等待时间，单位毫秒
    maxWait: 60000
    # 配置间隔多久才进行一次检测，检测需要关闭的空闲连接，单位是毫秒
    timeBetweenEvictionRunsMillis: 60000
    # 连接保持空闲而不被驱逐的最小时间
    minEvictableIdleTimeMillis: 300000
    # 用来检测连接是否有效的sql，要求是一个查询语句
    validationQuery: SELECT 1 FROM DUAL
    # 建议配置为true，不影响性能，并且保证安全性。申请连接的时候检测，如果空闲时间大于timeBetweenEvictionRunsMillis，执行validationQuery检测连接是否有效。
    testWhileIdle: true
    # 申请连接时执行validationQuery检测连接是否有效，做了这个配置会降低性能。
    testOnBorrow: false
    # 归还连接时执行validationQuery检测连接是否有效，做了这个配置会降低性能。
    testOnReturn: false
    # 是否缓存preparedStatement，也就是PSCache。PSCache对支持游标的数据库性能提升巨大，比如说oracle。在mysql下建议关闭。
    poolPreparedStatements: true
    # 配置监控统计拦截的filters，去掉后监控界面sql无法统计，'wall'用于防火墙
    filters: stat,wall,log4j
    # 要启用PSCache，必须配置大于0，当大于0时，poolPreparedStatements自动触发修改为true。
    maxPoolPreparedStatementPerConnectionSize: 20
    # 合并多个DruidDataSource的监控数据
    useGlobalDataSourceStat: true
    # 通过connectProperties属性来打开mergeSql功能；慢SQL记录
    connectionProperties: druid.stat.mergeSql=true;druid.stat.slowSqlMillis=500
```

#### 5.2.4 druid 常用配置项及解释

<div class="table-container">

| 配置                         | 缺省值             | 说明                                                                                                                                                                         |
|:-----------------------------|:-------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| name                         |                    | 配置这个属性的意义在于没如果存在多个数据源，监控的时候可以通过名字来区分开来。如果没有配置，将会生成一个名字，格式是”DataSource-“+System.identityHashCode(this)              |
| jdbcurl                      |                    | 连接数据库的url，不同数据库不一样                                                                                                                                            |
| username                     |                    | 连接数据库的用户名                                                                                                                                                           |
| password                     |                    | 连接数据库的密码。如果你不希望密码直接写在配置文件中                                                                                                                         |
| driverClassName              |                    | 这一项可配可不配，如果不配置druid会根据url自动识别dbType，然后选择相应的driverClassName(建议配置下)                                                                          |
| initialSize                  | 0                  | 初始化时建立物理连接的个数，初始化发生在显示调用init方法，或者第一次getConnection时                                                                                          |
| maxActive                    | 8                  | 最大连接池数量                                                                                                                                                               |
| maxIdle                      | 8                  | 已经不再使用，配置了也没效果                                                                                                                                                 |
| minIdle                      |                    | 最小连接池数量                                                                                                                                                               |
| maxWait                      |                    | 获取连接时最大等待时间，单位毫秒，配置了maxWait之后，缺省启用公平锁，并发效率会有所下降，如果需要可以通过配置useUnfairLock属性为true使用非公平锁                             |
| poolPreparedStatements       | false              | 是否缓存preparedStatement，也就是PsCache。PSCache对支持游标的数据库性能提升巨大，比如说oracle。在mysql下建议关闭                                                             |
| maxOpenPreparedStatements    | -1                 | 要启用PSCache，必须配置大于0，当大于0时，poolPreparedStatements自动触发修改为true。在Druid中，不会存在Oracle下PSCache占用内存过多的问题，可以把这个数值配置打一下，比如说100 |
| validationQuery              |                    | 用来检测连接是否有效的sql，要求是一个查询语句。如果validationQuery为null，testOnBorrow、testOnReturn 、testWhileIdle都不会起作用                                             |
| testOnBorrow                 | true               | 申请连接时执行validationQuery检测连接是否有效，做了这个配置会降低性能                                                                                                        |
| testOnReturn                 | false              | 归还连接时执行它validationQuery检测连接是否有效，做了这个配置会降低性能                                                                                                      |
| testWhileIdle                | false              | 建议配置为true，不影响性能，并且保证安全性。申请连接的时候检测，如果空闲时间大于timeBetweenEvictionRunMills，执行validationQuery检测连接是否有效                             |
| timeBetweenEvictionRunMillis | 1分钟              | 有两个含义:Destory线程会检测连接的间隔时间 testWhileIdle的判断依据，详细看testWhileIdele属性的说明                                                                           |
| numTestsPerEvictionRun       |                    | 不再使用，一个DruidDataSource只支持一个EvicationRun                                                                                                                          |
| minEvictableIdleTimeMillis   | 30分钟             |                                                                                                                                                                              |
| connectionInitSqls           |                    | 物理连接初始化的时候执行sql                                                                                                                                                  |
| exceptionSorter              | 根据DBType自动识别 | 当数据库抛出一些不可恢复的异常时，抛弃连接                                                                                                                                   |
| filters                      |                    | 属性类型是字符串，通过别名的方式配置扩展插件，常用的插件有:监控统计用的filter：stat日志用的filter;log4j防御注入的filter:wall                                                 |
| proxyFilters                 |                    | 类型是List，如果同时配置filter和proxyFilters，是组合关系，并非                                                                                                               |

</div>

#### 5.2.5 编写druid监控

``` java
import com.alibaba.druid.pool.DruidDataSource;
import com.alibaba.druid.support.http.StatViewServlet;
import com.alibaba.druid.support.http.WebStatFilter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.boot.web.servlet.ServletRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.annotation.PostConstruct;
import javax.sql.DataSource;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

/**
 * @author 成大事
 * @since 2022/5/9 10:23
 */
@Configuration
public class DruidConfig {
    
    @ConfigurationProperties(prefix = "spring.datasource")
    @Bean
    public DataSource druid(){
        return  new DruidDataSource();
    }

    /**
     * 配置 Druid 监控管理后台的Servlet；
     * 内置 Servlet 容器时没有web.xml文件，所以使用 Spring Boot 的注册 Servlet 方式
     * @return  ServletRegistrationBean
     */
    @Bean
    public ServletRegistrationBean statViewServlet(){
        ServletRegistrationBean bean = new ServletRegistrationBean(new StatViewServlet(), "/druid/*");
        // 这些参数可以在 com.alibaba.druid.support.http.StatViewServlet 的父类 com.alibaba.druid.support.http.ResourceServlet 中找到
        Map<String,String> initParams = new HashMap<>();

        initParams.put("loginUsername","admin");
        initParams.put("loginPassword","123456");
        //默认就是允许所有访问
        initParams.put("allow","");

        //deny：Druid 后台拒绝谁访问，表示禁止此ip访问
        // initParams.put("deny","192.168.10.132");
        bean.setInitParameters(initParams);
        return bean;
    }

    /**
     * 2、配置一个web监控的filter
     * @return FilterRegistrationBean
     */
    @Bean
    public FilterRegistrationBean webStatFilter(){
        FilterRegistrationBean bean = new FilterRegistrationBean();
        bean.setFilter(new WebStatFilter());

        Map<String,String> initParams = new HashMap<>();
        initParams.put("exclusions","*.js,*.css,/druid/*");

        bean.setInitParameters(initParams);

        bean.setUrlPatterns(Arrays.asList("/*"));

        return  bean;
    }

    /**
     * 解决druid 日志报错：discard long time none received connection:xxx
     * */
    @PostConstruct
    public void setProperties(){
        System.setProperty("druid.mysql.usePingMethod","false");
    }
    
}
```

#### 5.2.6 监控连接

启动项目，访问 [http://localhost](Springboot-入门及使用/http://localhost/):8080/druid/login.html 即可进入Druid监控的登录页面  
输入刚刚配置的用户名和密码

![image-20220601160725082](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601160725082.png)

顺利登陆相关后台，在后台可以对当前数据源的各项数据进行查看

![image-20220601160831465](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601160831465.png)

#### 5.2.7 可能出现的问题

如果出现这个报错：

![image-20220601160540334](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601160540334.png)

可能是没有引入log4j 的依赖。在pom文件中引入log4j即可：

``` markup
<dependency>
    <groupId>log4j</groupId>
    <artifactId>log4j</artifactId>
    <version>1.2.17</version>
</dependency>
```

## 5.3 Springboot整合mybatis-plus

### 5.3.1 添加mybatis-plus的依赖

``` markup
<!--mybatis-plus 的依赖-->     
<dependency>
    <groupId>com.baomidou</groupId>
    <artifactId>mybatis-plus-boot-starter</artifactId>
    <version>3.5.3</version>
</dependency>
```

### 5.3.2 添加数据库驱动坐标

``` markup
<!-- MySQL连接驱动 -->
<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
</dependency>
```

### 5.3.3添加数据库连接信息

在application.properties中添加数据库的连接信息

注意：高版本的url现在需要设置时区等信息

``` yaml
spring:  
  datasource:
    username: root               #数据库的用户名
    password: mysql729           #数据库的密码
    url: jdbc:mysql://localhost:3306/demo?useUnicode=true&characterEncoding=utf-8&useSSL=true&serverTimezone=Asia/Shanghai   #url
    driver-class-name: com.mysql.cj.jdbc.Driver             #数据库的驱动
```

### 5.3.4 添加mybatis-plus 配置信息

``` yaml
mybatis-plus:
  configuration:
    call-setters-on-nulls: true                             #如果map查出字段为空，也显示
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
    map-underscore-to-camel-case: true                          #下划线转驼峰
  mapper-locations: classpath:/mapper/xml/*Mapper.xml        #.xml所在的包
  type-aliases-package: com.example.Springboot.pojo     # 实体类包
  global-config:
    db-config:
      logic-delete-value: 0                                # 逻辑删除（不存在） 0
      logic-not-delete-value: 1                             # 逻辑删除（存在） 1
```

### 5.3.5 编写mybatis-plus 的配置类

包括分页插件、乐观锁等等

``` java
package com.example.demo.controller.config.mybatis;

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.autoconfigure.ConfigurationCustomizer;
import com.baomidou.mybatisplus.core.MybatisConfiguration;
import com.baomidou.mybatisplus.extension.MybatisMapWrapperFactory;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.OptimisticLockerInnerInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/**
 * @author 成大事
 * @since 2022/6/1 15:24
 */
@Configuration
@EnableTransactionManagement
@MapperScan("com.example.Springboot.mapper")   
public class MyBatisPlusConfig {
    
    /**注册乐观锁*/
    @Bean
    public MybatisPlusInterceptor MybatisPlusInterceptor() {
        MybatisPlusInterceptor mybatisPlusInterceptor = new MybatisPlusInterceptor();
        mybatisPlusInterceptor.addInnerInterceptor(new OptimisticLockerInnerInterceptor());
        return mybatisPlusInterceptor;
    }

    
    /**
     * 新的分页插件,一缓和二缓遵循mybatis的规则,
     * 需要设置 MybatisConfiguration#useDeprecatedExecutor = false 避免缓存出现问题(该属性会在旧插件移除后一同移除)
     */
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        PaginationInnerInterceptor paginationInnerInterceptor = new PaginationInnerInterceptor();
        paginationInnerInterceptor.setDbType(DbType.MYSQL);
        // 设置请求的页面大于最大页后操作，true调回到首页，false继续请求。默认false
        paginationInnerInterceptor.setOverflow(false);
        interceptor.addInnerInterceptor(paginationInnerInterceptor);
        return interceptor;
    }
    
    /**使用mybatis-plus  selectMaps 可以下划线转驼峰。*/
    @Bean
    public ConfigurationCustomizer mybatisConfigurationCustomizer(){
        return new ConfigurationCustomizer() {
            @Override
            public void customize(MybatisConfiguration configuration) {
                configuration.setObjectWrapperFactory(new MybatisMapWrapperFactory());
            }
        };
    }
}
```

一个自动填充的配置类：

``` java
package com.example.demo.config.mybatis;

import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.stereotype.Component;

import java.util.Date;

/**
 * @author 成大事
 * @since 2022/6/1 15:26
 */
@Component
public class AutoFillMetaObjectHandler implements MetaObjectHandler {
    
    @Override
    public void insertFill(MetaObject metaObject) {
        this.setFieldValByName("createTime", new Date(),metaObject);
        this.setFieldValByName("updateTime",new Date(),metaObject);
    }

    @Override
    public void updateFill(MetaObject metaObject) {
        // 更新时间，取当前时间，也可以自定义
        this.setFieldValByName("updateTime",new Date(),metaObject);
    }
}
```

### 5.3.6 添加mybatis-plus代码生成器的依赖

生成器的依赖：

``` markup
<dependency>
    <groupId>com.baomidou</groupId>
    <artifactId>mybatis-plus-generator</artifactId>
    <version>3.5.1</version>
</dependency>
```

模板引擎的依赖：

``` markup
<dependency>
    <groupId>org.apache.velocity</groupId>
    <artifactId>velocity-engine-core</artifactId>
    <version>2.3</version>
</dependency>
```

### 5.3.7 编写mybatis-plus代码生成器工具类

``` java
package com.example.demo.config.mybatis;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.generator.FastAutoGenerator;
import com.baomidou.mybatisplus.generator.config.OutputFile;
import com.baomidou.mybatisplus.generator.config.rules.DateType;
import com.baomidou.mybatisplus.generator.config.rules.NamingStrategy;
import com.baomidou.mybatisplus.generator.fill.Column;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * @author 成大事
 * @since 2022/6/1 15:29
 */
public class MybatisPlusGeneration {
    public static void main(String[] args) {
        String dataBaseName = "demo";
        String url = "jdbc:mysql://localhost:3306/"+dataBaseName+"?useSSL=false&serverTimezone=GMT%2B8&useUnicode=true&characterEncoding=utf-8";
        //数据库的账号
        String username = "root";
        //数据库的密码
        String password = "mysql729";

        //表名集合
        List<String> tables = new ArrayList<>();
        tables.add("user");

        FastAutoGenerator.create(url, username, password)
                //全局配置
                .globalConfig(builder -> {
                    builder.fileOverride()   // 开启覆盖之前生成的文件
                            .disableOpenDir()  //禁止打开输出目录
                            .outputDir(System.getProperty("user.dir") + "\\src\\main\\java")   //指定输出目录
                            .author("成大事")   //作者名
//                            .enableKotlin()      //开启 kotlin 模式
                            .enableSwagger()     //开启 swagger 模式
                            .fileOverride()      //覆盖
                            .dateType(DateType.ONLY_DATE)   //时间策略  定义生成的实体类中日期的类型 TIME_PACK=LocalDateTime;ONLY_DATE=Date;
                            .commentDate("yyyy-MM-dd HH:mm:ss");   //注释日期
//                            .disableOpenDir();   //禁止打开输出目录，默认打开
                })
                //包配置
                .packageConfig(builder -> {
                    builder.parent("com.example.demo")     //父包名
//                            .moduleName("demo")
                            .entity("pojo")                 //Entity 包名
                            .service("service")             //  Service 包名
                            .serviceImpl("service.impl")    //Service Impl 包名
                            .mapper("mapper")               //Mapper 包名
                            .xml("mapper.xml")              //  Mapper XML 包名
                            .controller("controller")       //Controller 包名
                            .other("utils")                //自定义文件包名    输出自定义文件时所用到的包名
                            .pathInfo(Collections.singletonMap(OutputFile.mapperXml, System.getProperty("user.dir") +
                                    "\\src\\main\\java\\com\\example\\demo\\mapper\\xml"));//指定xml位置
                    //配置 **Mapper.xml 路径信息：项目的 resources 目录的 Mapper 目录下
                })
                //策略配置
                .strategyConfig(builder -> {
                    builder.addInclude(tables)
                            .addTablePrefix("tbl_")//表名前缀，配置后生成的代码不会有此前缀

                            //service 的配置
                            .serviceBuilder()
                            .formatServiceFileName("%sService")//服务层接口名后缀
                            .formatServiceImplFileName("%sServiceImpl")//服务层实现类名后缀

                            //pojo 的配置
                            .entityBuilder()
                            .enableLombok()//实体类使用lombok,需要自己引入依赖
                            //.disableSerialVersionUID()  //不实现 Serializable 接口，不生产 SerialVersionUID
                            //.logicDeleteColumnName("status")//逻辑删除字段，使用delete方法删除数据时会将status设置为1。调用update方法时并不会将该字段放入修改字段中，而是在条件字段中
                            .enableTableFieldAnnotation()// 开启生成实体时生成字段注解@TableField
                            // 数据库表字段映射到实体的命名策略
                            .columnNaming(NamingStrategy.underline_to_camel)                //数据库表字段映射到实体的命名策略：下划线转驼峰命
                            .naming(NamingStrategy.underline_to_camel)                      //数据库表映射到实体的命名策略：下划线转驼峰命
                            .addTableFills(
                                    new Column("create_time", FieldFill.INSERT),
                                    new Column("update_time", FieldFill.INSERT_UPDATE)
                            )   //添加表字段填充，"create_time"字段自动填充为插入时间，"modify_time"字段自动填充为插入修改时间

                            //controller 的配置
                            .controllerBuilder()
                            .formatFileName("%sController")//控制类名称后缀
                            .enableRestStyle()

                            //mapper 的配置
                            .mapperBuilder()
                            .enableBaseResultMap()
                            .enableBaseColumnList()
                            .enableMapperAnnotation()           //开启 @Mapper 注解
                            .superClass(BaseMapper.class)    //设置父类
                            .formatMapperFileName("%sMapper")    //格式化 mapper 文件名称
                            .formatXmlFileName("%sMapper");       //格式化 Xml 文件名称
                })
//                .templateEngine(new FreemarkerTemplateEngine())
//                .templateEngine(new VelocityTemplateEngine())   // 默认的
                .execute();

    }
}
```

### 5.3.8 使用mybatis-plus代码生成器工具类

创建一张user表：

``` sql
CREATE TABLE `user` (
  `user_id` varchar(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `pwd` varchar(255) NOT NULL,
  `create_time` datetime NOT NULL COMMENT '创建时间',
  `update_time` datetime NOT NULL COMMENT '更新时间',
  PRIMARY KEY (`user_id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
```

使用工具类生成：

![image-20220601153403042](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601153403042.png)

### 5.3.9 查看生成的代码

#### 实体类Bean

如果数据库中的字段有注释，则会以@ApiModelProperty(“”)的形式展示：

@TableName(“user”) 表名

@TableId(“user\_id”) 主键

@TableField(“name”) 数据库中字段名

``` java
@Getter
@Setter
@TableName("user")
@ApiModel(value = "User对象", description = "")
public class User implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId("user_id")
    private String userId;

    @TableField("name")
    private String name;

    @TableField("pwd")
    private String pwd;

    @ApiModelProperty("创建时间")
    @TableField(value = "create_time", fill = FieldFill.INSERT)
    private Date createTime;

    @ApiModelProperty("更新时间")
    @TableField(value = "update_time", fill = FieldFill.INSERT_UPDATE)
    private Date updateTime;

}
```

#### Mapper

``` java
@Mapper
public interface UserMapper extends BaseMapper<User> {

}
```

注意：@Mapper标记该类是一个mybatis-plus的mapper接口，可以被spring boot自动扫描到spring上下文中

#### Mapper.xml 映射文件

``` markup
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<mapper namespace="com.example.demo.mapper.UserMapper">

    <!-- 通用查询映射结果 -->
    <resultMap id="BaseResultMap" type="com.example.demo.pojo.User">
        <id column="user_id" property="userId" />
        <result column="name" property="name" />
        <result column="pwd" property="pwd" />
        <result column="create_time" property="createTime" />
        <result column="update_time" property="updateTime" />
    </resultMap>

    <!-- 通用查询结果列 -->
    <sql id="Base_Column_List">
        user_id, name, pwd, create_time, update_time
    </sql>

</mapper>
```

#### Service

``` java
import com.example.demo.pojo.User;
import com.baomidou.mybatisplus.extension.service.IService;

/**
 *  服务类
 * @author 成大事
 * @since 2022-06-01 15:33:13
 */
public interface UserService extends IService<User> {

}
```

#### Impl

``` java
import com.example.demo.pojo.User;
import com.example.demo.mapper.UserMapper;
import com.example.demo.service.UserService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 *  服务实现类
 * @author 成大事
 * @since 2022-06-01 15:33:13
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

}
```

#### Controller

``` java
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *  前端控制器
 * @author 成大事
 * @since 2022-06-01 15:33:13
 */
@RestController
@RequestMapping("/user")
public class UserController {

}
```

@RestController 是 @Controller和@ResponseBody 结合。

### 5.3.9测试

在新生成的UserController类编写测试：

``` java
@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;
    
    @RequestMapping("/queryUser")
    public List<User> queryUser(){
        List<User> users = userService.list();
        return users;
    }

}
```

在浏览器入<http://localhost:8080/user/queryUser> 测试

![image-20220601154552894](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601154552894.png)

可以看到数据库的数据已经被查询出来了。并进行展示。

#### 5.3.10 可能会出现的问题

如果启动失败，出现这个错误：

![image-20220601154755466](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601154755466.png)

这是因为Springfox使用的路径匹配是基于AntPathMatcher的，而Spring Boot 2.6.X使用的是PathPatternMatcher。该注解可以更改匹配规则。你也可以直接修改配置spring.mvc.pathmatch.matching-strategy=ANT\_PATH\_MATCHER来更改规则

在yml配置文件中添加这个：

![image-20220601154926499](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601154926499.png)

还有就可在启动类上添加：@EnableWebMvc

``` JAVA
@EnableWebMvc
@SpringbootApplication
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

OK。

## 5.4 Springboot 整合Redis

### 5.4.1 添加redis 的起步依赖

``` markup
<!-- 配置使用redis启动器 -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
```

### 5.4.2 配置redis的连接信息

``` yaml
spring:  
  redis:
    database: 0             #redis 数据库索引（默认为0）
    host: 10.111.43.55   #redis 服务器地址
    port: 6379              #redis 服务器连接端口号
    password:               #redis 服务器连接密码  默认为空
    lettuce:
      pool:
        max-active: 8        # 连接池最大连接数(使用负值表示没有限制） 默认8
        max-wait: -1         #连接池最大阻塞等待时间（使用负值表示没有限制） 默认-1
        max-idle: 8          #连接池最大空闲连接 默认8
        min-idle: 0          #连接池最小空闲连接 默认 0
```

### 5.4.3 编写redis 的配置类

``` java
import com.fasterxml.jackson.annotation.JsonAutoDetect;
import com.fasterxml.jackson.annotation.PropertyAccessor;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.CachingConfigurerSupport;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext;
import org.springframework.data.redis.serializer.RedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import java.time.Duration;

@EnableCaching
@Configuration
public class RedisConfig extends CachingConfigurerSupport {
    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory factory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        RedisSerializer<String> redisSerializer = new StringRedisSerializer();
        Jackson2JsonRedisSerializer jackson2JsonRedisSerializer = new Jackson2JsonRedisSerializer(Object.class);
        ObjectMapper om = new ObjectMapper();
        om.setVisibility(PropertyAccessor.ALL, JsonAutoDetect.Visibility.ANY);
        om.enableDefaultTyping(ObjectMapper.DefaultTyping.NON_FINAL);
        jackson2JsonRedisSerializer.setObjectMapper(om);
        template.setConnectionFactory(factory);
        //key序列化方式
        template.setKeySerializer(redisSerializer);
        //value序列化
        template.setValueSerializer(jackson2JsonRedisSerializer);
        //value hashmap序列化
        template.setHashValueSerializer(jackson2JsonRedisSerializer);

        // value序列化方式采用jackson
        template.setValueSerializer(jackson2JsonRedisSerializer);
        // hash的value序列化方式采用jackson
        template.setHashValueSerializer(jackson2JsonRedisSerializer);
        template.afterPropertiesSet();
        return template;
    }

    @Bean
    public CacheManager cacheManager(RedisConnectionFactory factory) {
        RedisSerializer<String> redisSerializer = new StringRedisSerializer();
        Jackson2JsonRedisSerializer jackson2JsonRedisSerializer = new Jackson2JsonRedisSerializer(Object.class);
        //解决查询缓存转换异常的问题
        ObjectMapper om = new ObjectMapper();
        om.setVisibility(PropertyAccessor.ALL, JsonAutoDetect.Visibility.ANY);
        om.enableDefaultTyping(ObjectMapper.DefaultTyping.NON_FINAL);
        jackson2JsonRedisSerializer.setObjectMapper(om);
        // 配置序列化（解决乱码的问题）,过期时间600秒
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(Duration.ofSeconds(600))
                .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(redisSerializer))
                .serializeValuesWith(RedisSerializationContext.SerializationPair.fromSerializer(jackson2JsonRedisSerializer))
                .disableCachingNullValues();
        RedisCacheManager cacheManager = RedisCacheManager.builder(factory)
                .cacheDefaults(config)
                .build();
        return cacheManager;
    }
}
```

### 5.4.4 编写redis 的工具类

``` java
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;

import javax.annotation.Resource;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

/**
 * @author 成大事
 * @date 2022/1/5 12:56
 */
@Component
public final class RedisUtil {
    ... ... ...
        
     /**
     * 普通缓存放入
     *
     * @param key   键
     * @param value 值
     * @return true成功 false失败
     */

    public boolean set(String key, Object value) {
        try {
            redisTemplate.opsForValue().set(key, value);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /**
     * 普通缓存放入并设置时间
     *
     * @param key   键
     * @param value 值
     * @param time  时间(秒) time要大于0 如果time小于等于0 将设置无限期
     * @return true成功 false 失败
     */

    public boolean set(String key, Object value, long time) {
        try {
            if (time > 0) {
                redisTemplate.opsForValue().set(key, value, time, TimeUnit.SECONDS);
            } else {
                set(key, value);
            }
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }
  ... ... ...
}
```

### 5.4.5测试：

``` java
@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private RedisUtil redisUtil;

    @RequestMapping("/code")
    public String queryUser(@RequestParam("code") String code){
        redisUtil.set("111",code,100);
        return "Success";
    }
    
}
```

在浏览器输入：<http://localhost:8080/user/code?code=666>

![image-20220601162023993](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601162023993.png)

查看redis 的情况：

![image-20220601161951238](/2022/06/22/Springboot-%E5%85%A5%E9%97%A8%E5%8F%8A%E4%BD%BF%E7%94%A8/image-20220601161951238.png)
