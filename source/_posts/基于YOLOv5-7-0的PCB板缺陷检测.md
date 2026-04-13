---
title: "基于YOLOv5-7.0的PCB板缺陷检测"
date: 2023-10-19 09:53:14
updated: 2023-10-19 09:53:14
categories:
- 学习笔记
tags:
- YOLO
csdn: https://blog.csdn.net/m0_49683806/article/details/133899280
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/133899280>

## <span id="_1"></span>参考引用

你的陈某某-[基于YOLOv5的PCB板缺陷检测](https://blog.csdn.net/weixin_45679938/article/details/118803745?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522169767935416800215044920%2522%252C%2522scm%2522%253A%252220140713.130102334..%2522%257D&request_id=169767935416800215044920&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~all~top_click~default-1-118803745-null-null.142%5Ev96%5Epc_search_result_base6&utm_term=%E5%9F%BA%E4%BA%8Eyolov5%E7%9A%84PCB%E7%BC%BA%E9%99%B7%E6%A3%80%E6%B5%8B&spm=1018.2226.3001.4187)

## <span id="_3"></span>一、数据集介绍

印刷电路板（PCB）瑕疵数据集。它是一个公共合成PCB数据集，包含1386张图像，具有6种缺陷（漏孔、鼠咬、开路、短路、杂散、杂铜），用于图像检测、分类和配准任务。

下载地址：[数据集](https://robotics.pkusz.edu.cn/resources/dataset/)  
![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/45996a40bfdb6ef25880889e62dc881e.png)

数据样本示例：

![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/414b467dbacf84916398dc2d26b6fd8f.jpeg)

## <span id="_13"></span>二、环境配置

1、Gitub官网下载yolov5源码：[官方地址](https://github.com/ultralytics/yolov5)

2、Anaconda 安装配置（省略）

3、创建新的环境（python=3.8就行，因为使用的是7.0的版本，3.6有点低。）

``` shell
conda create -n pytorch python=3.8.5
```

4、安装pytorch：[pytorch官网](https://pytorch.org/)  
![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/072a007f59e843d6e769302edfcdc87f.png)

``` shell
conda install pytorch torchvision torchaudio pytorch-cuda=11.8 -c pytorch -c nvidia
```

5、yolov5的依赖下载

根据下载的 yolov5中的requirements.txt进行安装（缺啥补啥）【注意：具体安装以yolov5的readme.md为主！】

``` shell
pip install -r requirements.txt
```

## <span id="_38"></span>三、构建训练数据集

1、先构建数据集文件夹

下载好的PCB\_DATASET解压后。是下面这种格式。  
![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/56b7602f12416806f04985474410c7ef.png)  
官网下载的PCB数据按照缺陷类划分文件夹的

![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/75edfff77e9aa8505884453a7a492d98.png)  
将每个文件夹内的东西都复制出来到这个文件中。  
![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/e5b1df9471792937d34ab7960bda1fcf.png)  
然后删掉分类的文件夹。

![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/fbe2e14a0bbe1dc4d4911852517efd3a.png)  
images文件夹内的内容也是一样的。

``` python
├── PCB_DATASET
│   ├── Annotations  进行 detection 任务时的标签文件，xml 形式，文件名与图片名一一对应
│   ├── images  存放 .jpg 格式的图片文件
│   ├── ImageSets  存放的是分类和检测的数据集分割文件，包含 train.txt,val.txt ,trainval.txt,test.txt
│   ├── labels  存放label标注信息的txt文件，与图片一一对应

├── ImageSets(train，val，test建议按照8：1：1比例划分)
│   ├── train.txt  写着用于训练的图片名称
│   ├── val.txt  写着用于验证的图片名称
│   ├── trainval.txt  train与val的合集
│   ├── test.txt  写着用于测试的图片名称
```

![在这里插入图片描述](/2023/10/19/基于YOLOv5-7-0的PCB板缺陷检测/63e6bccdbfd6a8510b28f54401040cf3.png)

2、训练数据生成，分为两个代码（训练集划分代码与用于yolo训练的txt格式代码）

（1）训练集划分代码

在PCB\_DATASET文件夹下新建ImageSets文件夹。

用途：主要是将数据集分类成训练数据集和测试数据集，默认train，val，test按照比例进行随机分类，运行后ImagesSets文件夹中会出现四个文件，主要是生成的训练数据集和测试数据集的图片名称。

``` python
import os
import random

trainval_percent = 0.9
train_percent = 0.9
xmlfilepath = 'D:\\pcb\\PCB_DATASET\\Annotations'
txtsavepath = 'D:\\pcb\\PCB_DATASET\\ImageSets'
total_xml = os.listdir(xmlfilepath)

num = len(total_xml)
list = range(num)
tv = int(num * trainval_percent)
tr = int(tv * train_percent)
trainval = random.sample(list, tv)
train = random.sample(trainval, tr)

ftrainval = open(txtsavepath+'\\trainval.txt', 'w')
ftest = open(txtsavepath+'\\test.txt', 'w')
ftrain = open(txtsavepath+'\\train.txt', 'w')
```
