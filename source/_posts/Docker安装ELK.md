---
title: Docker安装ELK
date: 2022-05-22
categories:
- Docker
- ElasticSearch
- Kibana
- Logstash
tags:
- Docker
- ElasticSearch
- Kibana
- Logstash
cover: /medias/index/20.jpg
---

# Docker 安装ElasticSearch

## 我是参考这几篇博客。

参考这几篇博客，然后自己成功后，做一个记录。大家都可以去看看

> <https://blog.csdn.net/qq_40942490/article/details/111594267>  
> <https://zhuanlan.zhihu.com/p/257867352>  
> <https://www.cnblogs.com/fkaka/p/15205675.html>
>
> ## 第一步：确保你的虚拟机或者是服务器已经安装了Docker
>
> 没有安装的可以参考这个[docker安装](Docker安装ELK/https://blog.csdn.net/m0_49683806/article/details/123687886)
>
> ## 第二步：安装ElasticSearch
>
> 这次安转的7.7.0的版本
>
> ### 安装
>
> 使用docker 直接获取es的镜像  
>
> ``` bash
> docker pull elasticsearch:7.7.0
> ```
>
>   
> 命令执行完后，使用docker images查看镜像是否拉取成功  
> ![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/31f368eec7704b16b146300b2e8c982c.png)  
> ok，下载成功了！

### 执行

镜像下载成功，使用镜像创建容器。

### 修改配置文件

``` bash
mkdir -p /mydata/elasticsearch/config
mkdir -p /mydata/elasticsearch/data/
mkdir -p /mydata/elasticsearch/plugins
echo "http.host: 0.0.0.0" >> /mydata/elasticsearch/config/elasticsearch.yml
chmod -R 777 file
```

#### 启动容器

注意：启动前需要在服务器新建下列文件夹，并且文件夹的权限要改成使用chmod -R 777 file修改文件读写权限  

``` bash
docker run --name elasticsearch -p 9200:9200 -p 9300:9300 \
-e "discovery.type=single-node" -e ES_JAVA_OPTS="-Xms512m -Xmx512m"  \
-v /mydata/elasticsearch/config/elasticsearch.yml:/usr/share/elasticsearch/config/elasticsearch.yml \
-v /mydata/elasticsearch/data/:/usr/share/elasticsearch/data \
-v /mydata/elasticsearch/plugins:/usr/share/elasticsearch/plugins \
-d elasticsearch:7.7.0
```

  
参数说明：  

``` bash
--name表示镜像启动后的容器名称  

-d: 后台运行容器，并返回容器ID；

-e: 指定容器内的环境变量

-p: 指定端口映射，格式为：主机(宿主)端口:容器端口

discovery.type=single-node：单机运行

如果启动不了，可以加大内存设置：-e ES_JAVA_OPTS="-Xms512m -Xmx512m"
```

  
使用**docker ps**查看一下：  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/bb814aac15b34062874942e5c796c697.png)

### 查看

es默认端口为9200，只用ip地址+端口号直接访问，所以在浏览器中输入**ip:9200**，如果出现以下界面就是安装成功了！  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBAQ0gtU2VyZW5kaXBpdHk=,size_20,color_FFFFFF,t_70,g_se,x_16.png)  
ok！到此。ElasticSearch：7.7.0安装成功了！

## 安装ElasticSeach的一些工具

### 安装ElasticSeach-head

#### 安装

同样使用docker进行安装。先拉取镜像，使用下面的命令：  

``` bash
#拉取镜像
docker pull mobz/elasticsearch-head:5
```

  
使用docker images，查看镜像是否拉取成功  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/a91b2bdb91354507b28856d4294daa0b.png)

#### 启动容器

``` bash
#创建容器
docker create --name elasticsearch-head -p 9100:9100 mobz/elasticsearch-head:5

#启动容器
docker start elasticsearch-head
```

-   安装ElasticSearch时是容器创建成功后直接在后台就运行了，但在安装ElasticSearch-Head时并没有保持一致。

-   而是指定容器名，端口号就直接执行了，这样执行完成后是创建了一个容器，并没有运行。

-   所以还需要一个操作，那就是启动容器docker start 容器id。

-   安装完成直接使用域名加端口9100即可访问。![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBAQ0gtU2VyZW5kaXBpdHk=,size_20,color_FFFFFF,t_70,g_se,x_16-16532235677981.png)

    #### 处理跨域

    在连接ElasticSearch会发现无法连接，由于时前后端分离开发，所以会存在跨域问题，需要在服务端做跨域处理。  
    执行命令

    ``` bash
    docker exec -it elasticsearch(或者容器id) /bin/bash
    ```

    ![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/dd291e0bc4404904a4de8a5be65fa5d2.png)

进入到第一步创建的ElasticSearch容器中，修改配置文件  

``` bash
vi/vim config/elasticsearch.yml
```

  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/f78978fb19f648c2b22c12f86a1d78e7.png)  
把这两行写进配置文件中(注意是yml配置文件)：  

``` yaml
http.cors.enabled: true 
http.cors.allow-origin: "*"
```

  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/2670d425cb5d4d3588300c71a10ffeb3.png)  
配置修改完后需执行命令exit退出容器，接着执行docker restart 容器ID重启容器即可。

#### 处理406和es-head不显示数据的问题

此时通过== ElasticSearch-Head ==可以成功连接ElasticSearch了，但进行数据操作时会报406错误。

只需要修改== ElasticSearch-Head ==容器中的配置即可，将配置文件复制到宿主机进行修改。  

``` bash
#复制vendor.js到外部
docker cp 容器id:/usr/src/app/_site/vendor.js /usr/local/

#修改vendor.js
vim vendor.js
```

进入到/usr/local即可看到从容器中复制出来的文件vendor.js。

修改文件第6886、7574行，将”application/x-www-from-urlencodes”修改为”application/json;charset=UTF-8”即可  
![在这里插入图片描述](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBAQ0gtU2VyZW5kaXBpdHk=,size_20,color_FFFFFF,t_70,g_se,x_16-16532235677992.png)

修改后再将文件复制到容器中，从容器复制文件到宿主机命令已经使用过了，那么现在只不过是把俩个目录反过来即可执行docker cp /usr/local/vendor.js 容器ID:/usr/src/app/\_site  

``` bash
docker cp /usr/local/vendor.js  容器id:/usr/src/app/_site
```

最后一步重启ElasticSearch-Head容器就结束了。  

``` bash
docker restart 容器id
```

### 安装IK分词器

> 首先问一个问题，ElasticSearch中自带的有分词器为什么还要使用IK分词器？  
> 在ElasticSearch中的分词器会把中文分为一个一个的字，例如”今天是周五”，会被分成“今”、“天”、“是”，“周”、“五”，这里很明显是不合适的，在大多数场景下需要的是词而不是字。  
> 所以就需要安装中文分词器IK来解决这个问题。  
> IK提供了两个分词算法：ik\_smart和ik\_max\_word，其中ik\_smart为最少切分，ik\_max\_word为最细力度。  
> 这里需要注意安装的版本需要跟ElasticSearch版本一致。

#### 第一种离线安装

下载ik分词器压缩包：[ik分词器:7.7.0](Docker安装ELK/https://github.com/medcl/elasticsearch-analysis-ik/releases/download/v7.7.0/elasticsearch-analysis-ik-7.7.0.zip)  
使用xftp将分词器上传到服务器或者虚拟机中的/tmp中  

``` bash
#将压缩包移动到容器中
docker cp /tmp/elasticsearch-analysis-ik-7.7.0.zip elasticsearch:/usr/share/elasticsearch/plugins

#进入容器
docker exec -it elasticsearch /bin/bash  

#创建目录
mkdir /usr/share/elasticsearch/plugins/ik

#将文件压缩包移动到ik中
mv /usr/share/elasticsearch/plugins/elasticsearch-analysis-ik-7.7.0.zip /usr/share/elasticsearch/plugins/ik

#进入目录
cd /usr/share/elasticsearch/plugins/ik

#解压
unzip elasticsearch-analysis-ik-7.7.0.zip

#删除压缩包
rm -rf elasticsearch-analysis-ik-7.7.0.zip
```

  
退出并重启镜像

#### 第二种使用wget进行安装

``` bash
wget https://github.com/medcl/elasticsearch-analysis-ik/releases/download/v7.7.0/elasticsearch-analysis-ik-7.7.0.zip
```

当你使用wget安装出现Unable to establish SSL connection时执行以下俩个命令即可。

yum install opensslls

yum install openssl-devel

执行cd /usr/share/elasticsearch/plugins来到插件目录创建一个IK目录。

将压缩包移动到IK目录中，执行解压指令elasticsearch-analysis-ik-7.7.0.zip

接着删除压缩包即可，此时你可以看到一个config包和几个jar包

最后退出容器，重启重启容器即可。

### 安装拼音分词器

# Docker安装Kibana

## 一、拉取镜像

一定要确保kibana的版本和你安装的ES的版本是一致的。

``` bash
docker pull kibana:7.7.0
```

## 二、配置文件

``` bash
mkdir -p /mydata/kibana/config/
vi /mydata/kibana/config/kibana.yml
```

将以下内容写进去

``` bash
#
# ** THIS IS AN AUTO-GENERATED FILE **
#

# Default Kibana configuration for docker target
server.name: kibana
server.host: "0"
# ip 改成自己的
elasticsearch.hosts: [ "http://10.111.43.55:9200" ]
xpack.monitoring.ui.container.elasticsearch.enabled: true
```

**注意：请根据实际情况，修改elasticsearch地址。**

## 三、启动

``` bash
docker run -d \
  --name=kibana \
  --restart=always \
  -p 5601:5601 \
  -v /mydata/kibana/config/kibana.yml:/usr/share/kibana/config/kibana.yml \
  kibana:7.7.0
```

### 查看日志

``` bash
docker logs -f kibana
```

如果出现以下信息、说明启动成功了。

![image-20220522210327307](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/image-20220522210327307.png)

## 访问页面

``` none
http://10.111.43.55:5601
```

![image-20220522210443222](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/image-20220522210416546.png) ![image-20220522210443222](/2022/05/22/Docker%E5%AE%89%E8%A3%85ELK/image-20220522210443222.png)

ok 安装成功了。
