---
title: Linux（Centos7）安装Docker 教程
date: 2024-03-07 13:14:57
updated: 2024-03-07 13:14:57
categories:
- Docker
tags:
- linux
- docker
- 运维
csdn: https://blog.csdn.net/m0_49683806/article/details/136530917
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/136530917>

> 要安装Docker Engine，您需要CentOS 7或8的维护版本。不支持或未测试存档版本。

## <span id="1_4"></span>1，卸载旧版本

``` powershell
sudo yum remove docker \
                  docker-client \
                  docker-client-latest \
                  docker-common \
                  docker-latest \
                  docker-latest-logrotate \
                  docker-logrotate \
                  docker-engine
```

![在这里插入图片描述](/2024/03/07/Linux-Centos7-安装Docker-教程/aa71c3e75753a36b65cc9921acd1dd67.png)  
yum报告没有安装这些软件包就可以了。

## <span id="2docker_17"></span>2，安装docker软件包

``` powershell
sudo yum install -y yum-utils
```

## <span id="3_21"></span>3,设置镜像仓库地址

``` powershell
# 默认是国外的
sudo yum-config-manager \
    --add-repo \
    https://download.docker.com/linux/centos/docker-ce.repo
    
# 换成阿里云镜像地址
sudo yum-config-manager \
    --add-repo \
    http://mirrors.aliyun.com/docker-ce/linux/centos/docker-ce.repo
```

![在这里插入图片描述](/2024/03/07/Linux-Centos7-安装Docker-教程/d3123bb3f71ce57cd70714403d1d7c24.png)

## <span id="4Docker_Engine_34"></span>4,安装最新版Docker Engine容器

安装前建议先将将服务器上的软件包信息现在本地缓存,以提高安装软件的速度

``` powershell
sudo yum makecache fast
```

![在这里插入图片描述](/2024/03/07/Linux-Centos7-安装Docker-教程/32007733201ab5d043f8b3b27f371d54.png)

``` powershell
# docker-ce社区版(docker-ee企业版)
sudo yum install docker-ce docker-ce-cli containerd.io
```

![在这里插入图片描述](/2024/03/07/Linux-Centos7-安装Docker-教程/7a2516cab11039d45cc5df4deedece99.png)安装完成后，Docker只安装但并未启动

## <span id="5Docker_45"></span>5，启动Docker

``` powershell
sudo systemctl start docker
```

然后可用docker version命令测试Docker是否安装成功，并查看Docker的版本信息  
![在这里插入图片描述](/2024/03/07/Linux-Centos7-安装Docker-教程/d7de7b5bda79a19eb69df7ff5a5ab8a6.png)
