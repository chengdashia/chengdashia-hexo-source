---
title: Windows10+CLion+OpenCV4.5.2开发环境搭建
date: 2023-11-04 15:49:18
updated: 2023-11-04 15:49:18
categories:
- C++
tags:
- 人工智能
- OpenCV
- c++
- visual studio
- cmake
csdn: https://blog.csdn.net/m0_49683806/article/details/134218833
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/134218833>

## <span id="OpenCV_1"></span>OpenCV准备

### <span id="_2"></span>下载

官网：[OpenCV](https://opencv.org/releases/)  
![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/293e4eccee5aea64e3acfed2a1ed3c51.png)  
往下滑，找到自己需要下载的版本。我下载的是4.5.2。

### <span id="_6"></span>解压

选择好解压的位置。进行解压。  
![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/8d9d53ac7d407f41f985abfb95bd428a.png)

### <span id="_9"></span>环境变量配置

复制刚才解压缩的文件路径。  
![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/a0eb01b034f880ac6601cce16d166855.png)  
添加到path的变量中。  
![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/7aaa395f861b782eba96722e1251684c.png)

## <span id="clion_14"></span>clion配置

### <span id="_15"></span>新建工程

![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/d1b2d3a30da3cec39bfa96155f63f638.png)

### <span id="_17"></span>选择编译工具

选择使用Visual Studio的编译工具。这样就跟在Visual Studio里面配置是差不多的。

![在这里插入图片描述](/2023/11/04/Windows10-CLion-OpenCV4-5-2开发环境搭建/c6e2b2ed0706a9aba6731af0d73d6d87.png)

### <span id="CMakeListstxt_21"></span>编写CMakeLists.txt

将OpenCV的包含目录、库目录还有链接静态库进行填充。实际路径根据自己的情况。

``` shell
# cmake 最低版本要求
```
