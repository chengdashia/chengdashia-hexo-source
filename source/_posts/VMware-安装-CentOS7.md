---
title: VMware 安装 CentOS7
date: 2024-01-19 12:40:45
updated: 2024-01-19 12:40:45
categories:
- Linux
tags:
- centos
- vmware
csdn: https://blog.csdn.net/m0_49683806/article/details/135694722
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/135694722>

## <span id="_1"></span>镜像下载

镜像下载地址：<https://mirrors.ustc.edu.cn/centos/7.9.2009/isos/x86_64/>  
![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/78051a358278dd13076abe1f90b56239.png)

## <span id="VMware_4"></span>VMware创建

### <span id="_5"></span>创建新的虚拟机

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/d8220b88ba7415d8e2f3a9b58b8e43a1.png)

### <span id="_7"></span>直接自定义了

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/220ee3446da0843b20375be5b03f0163.png)  
直接下一步  
![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/7df01faf71822c3b0dded342fcdd2e0d.png)

### <span id="_11"></span>选择镜像所在位置

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/c527290ce92778042d5c6aae3b48fac1.png)

### <span id="_13"></span>更改虚拟机的名称和存储位置（尽量不要使用默认位置）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/bea9fc9d4c9820a01080b8a5fb41e9a2.png)

### <span id="_15"></span>设置虚拟机的配置（根据自己的情况而定）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/25e83ac1e936570840075cce179fb3f1.png)

### <span id="_17"></span>设置虚拟机的内存（根据自己情况而定）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/78fa62ec6f9c73cceff530f398ecc4ca.png)

### <span id="NAT_19"></span>设置网络类型（使用NAT，默认即可）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/0e5df7249ff1ada2e13b76935e2fd496.png)

### <span id="IO_21"></span>I/O控制器类型（默认）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/2d0660a9bf6b0bae05fb5b5ed34f15bc.png)

### <span id="_23"></span>虚拟磁盘类型（默认）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/2a899d124ad155bc39e2ca2674d2db96.png)

### <span id="_25"></span>选择磁盘（默认）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/b6f901221b1c9d404101736e93ff3e01.png)

### <span id="_27"></span>指定磁盘容量（根据自己的需求）

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/367481db37fbc5eef7c07fd864f59789.png)

### <span id="_29"></span>选择存储位置

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/0d7c5ab9d6cf8f09d558fe154092d41c.png)

### <span id="_31"></span>点击完成，进行安装

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/74890343e8318a8adfa8e483be9242b2.png)

## <span id="_33"></span>镜像安装

### <span id="English_34"></span>进入安装页面，确认安装。使用English即可。

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/6e22b2c1e8fe087953e065476dfd75b9.png)

### <span id="_38"></span>进行磁盘设置

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/8418191ed36d97dcc9e2b0f0a0e581ff.png)  
**直接Done**  
![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/50e7e4148f5e1dceb2a089d9f8b0aec4.png)

### <span id="_42"></span>开始安装

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/16559c99001b6b13978c002224ac69fc.png)

### <span id="_44"></span>设置密码

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/8f020a0072eaa90f3fbae5d646881b5b.png)  
**直接Done**  
![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/e25b3d17864276156ae02a292e9251bb.png)

### <span id="Reboot_48"></span>Reboot：重启即可安装成功

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/ab65c53f4b215def709a623ce47cff2d.png)

**用户名如果没有配置就是root，密码就是开始自己配置的。**

![在这里插入图片描述](/2024/01/19/VMware-安装-CentOS7/84385df69d7bdfc3dc6f5f0a8d21413b.png)

## <span id="_54"></span>刚安装不能联网

[解决centos 7刚安装不能联网](https://blog.csdn.net/m0_49683806/article/details/123356006?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522170563626216800211531273%2522%252C%2522scm%2522%253A%252220140713.130102334.pc%255Fblog.%2522%257D&request_id=170563626216800211531273&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~blog~first_rank_ecpm_v1~rank_v31_ecpm-2-123356006-null-null.nonecase&utm_term=centos&spm=1018.2226.3001.4450)
