---
title: Visual Studio 2022 + OpenCV 4.5.2 安装与配置教程
date: 2023-11-06 16:09:24
updated: 2023-11-06 16:09:24
categories:
- 安装教程
tags:
- visual studio
- opencv
- webpack
csdn: https://blog.csdn.net/m0_49683806/article/details/134247646
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/134247646>

## <span id="OpenCV_2"></span>OpenCV的下载与配置

参考这个OpenCV的下载与环境变量的配置：  
[Windows10+CLion+OpenCV4.5.2开发环境搭建](https://blog.csdn.net/m0_49683806/article/details/134218833?spm=1001.2014.3001.5501)

## <span id="Visual_Studio_2022_6"></span>Visual Studio 2022的配置

### <span id="_7"></span>新建工程

创建新项目  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/fb3d4111f4bea8666fa9a5a7052aa9ab.png)  
选择空项目，并点击下一步  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/f9f2adc0a9efc57ef0576790ff3dfbdd.png)  
填写好项目名称，选择好项目所在位置，点击创建。项目创建完成。  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/35a8b5f0e4507b6af095c291d87355c9.png)

### <span id="_14"></span>新建文件

在解决方案资源管理器下，在源文件上右键单击----&gt;添加-----&gt;新建项。

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/17da04840e99f50aedd1584c6fc842a1.png)  
选c++文件，命名，点击添加，添加之后c++文件就在源文件目录下了。  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/65ede8603bd3ab8b5456d8bea27e014c.png)

### <span id="_20"></span>新建项目属性表

> 因为第一次配置OpenCV，所以要添加一个属性表，添加完其他项目如果需要OpenCV，就可以直接添加现有属性表，一键完成配置。

打开属性管理器：视图 -&gt;其他窗口 -&gt;属性管理器。

-   当工程选择的是debug时，这里选择debug；
-   当工程选择的是release时，这里就编辑release的属性。

以64位Debug为例，右击Debug \| x64，添加新项目属性表。

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/990cf8de1f1c9a8547785112d320a7ba.png)  
给属性表命名，然后选择存储位置，最好是公共位置，其他项目如果需要直接加载即可。

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/0b6012f382069646c2dce2cc62212979.png)

### <span id="_33"></span>环境配置

在属性管理器中，在 Debug \| x64 上，右键单击选择属性，进行属性的配置。

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/a26615b9e1aa9c3bde1d04d22bafbe27.png)

在通用属性中，点击VC++目录，点击包含目录，然后将OpenCV的两个包含目录添加进去：

E:\\studyTools\\OpenCV\\opencv\\build\\include  
E:\\studyTools\\OpenCV\\opencv\\build\\include\\opencv2

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/a15b9e7890caf5426d68c5c163c13853.png)

添加完后，继续点击库目录，将OpenCV的库目录添加进去：

E:\\studyTools\\OpenCV\\opencv\\build\\x64\\vc15\\lib

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/79c98c0796b3276efce820f76c8e1d3e.png)  
添加完后，点击连接器，点击输入，点击附加依赖项，添加lib文件，lib文件可以在E:\\studyTools\\OpenCV\\opencv\\build\\x64\\vc15\\lib中查看，数字后面带d的表示debug，选这个就行了（添加依赖项的时候可不用路径，只输入文件名，如：opencv\_world411d.lib）。  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/a7c5e895797c58579899c925832f9e43.png)

### <span id="_52"></span>测试

#### <span id="_53"></span>先写一个输出

``` cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Hello World!!!" << endl;
    return 0;
}
```

#### <span id="OpenCV_x64__Debug_62"></span>将OpenCV的动态链接库添加到项目的 x64 \| Debug下

在OpenCV的 E:\\studyTools\\OpenCV\\opencv\\build\\x64\\vc15\\bin目录下

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/660b590deb33562d9b9ba15e45721fa4.png)  
将其复制到项目的 x64 \| Debug下，你是什么环境，就是那个环境的目录下。  
![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/2385574b22a78547c5c3edba591d4510.png)

#### <span id="_68"></span>测试配置效果

编写测试代码，使用OpenCV读取图片并进行展示。

``` cpp
#include <opencv2/opencv.hpp>
using namespace cv;
int main() {

    Mat img = imread("C:\\Users\\pc\\Desktop\\zcy.jpg");
    imshow("img", img);

    waitKey(0);
    destroyAllWindows();
    return 0;
}
```

点击运行。

![在这里插入图片描述](/2023/11/06/Visual-Studio-2022-OpenCV-4-5-2-安装与配置教程/b87cfd2c0c2ff225f35119ea2b0c452d.png)

## <span id="Other_86"></span>Other

Visual Studio的其他版本还有OpenCV的其他版本也是类似的。
