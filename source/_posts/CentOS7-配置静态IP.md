---
title: CentOS7 配置静态IP
date: 2024-01-19 19:04:40
updated: 2024-01-19 19:04:40
categories:
- Linux
tags:
- tcp/ip
- 网络协议
- 网络
- centos
csdn: https://blog.csdn.net/m0_49683806/article/details/135704351
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/135704351>

## <span id="_1"></span>在解决了刚安装不能联网后

[解决centos 7刚安装不能联网](https://blog.csdn.net/m0_49683806/article/details/123356006?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522170563626216800211531273%2522%252C%2522scm%2522%253A%252220140713.130102334.pc%255Fblog.%2522%257D&request_id=170563626216800211531273&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~blog~first_rank_ecpm_v1~rank_v31_ecpm-2-123356006-null-null.nonecase&utm_term=centos&spm=1018.2226.3001.4450)

## <span id="IP_3"></span>配置静态IP

> 在 CentOS 7 中配置静态 IP 地址通常涉及修改网络配置文件。

### <span id="1DHCPIP_7"></span>1.查看配置好网卡后，DHCP动态分配的IP地址

![在这里插入图片描述](/2024/01/19/CentOS7-配置静态IP/8c18843eaf3f1aec5c15af92fc1b90ba.png)

### <span id="2__11"></span>2. 查看网关

![在这里插入图片描述](/2024/01/19/CentOS7-配置静态IP/7232c8162d078301faaa9b46dabeccc4.png)  
![在这里插入图片描述](/2024/01/19/CentOS7-配置静态IP/456740e1b82051585895a116ccfab908.png)  
网关地址在配置IP有用。

### <span id="3_IP_15"></span>3. 更改IP地址文件

``` bash
vi /etc/sysconfig/network-scripts/ifcfg-ens33
```

在文件中，找到或添加以下行，并用你自己的网络设置替换相应的值：

``` bash
BOOTPROTO=static
ONBOOT=yes
IPADDR=192.168.160.133
NETMASK=255.255.255.0
GATEWAY=192.168.160.2
DNS1=8.8.8.8
DNS2=8.8.4.4
```

-   `BOOTPROTO` 设置为 `static` 表明这是一个静态 IP 配置。
-   `ONBOOT` 设置为 `yes` 以确保网络接口随系统启动而激活。
-   `IPADDR` 是你要分配给网络接口的静态 IP 地址。
-   `NETMASK` 是子网掩码。
-   `GATEWAY` 是默认网关。
-   `DNS1` 和 `DNS2` 是你的 DNS 服务器地址，这里使用了 Google 的公共 DNS 服务器地址作为示例。

### <span id="4__38"></span>4. 重启网络服务

保存并关闭文件后，重新启动网络服务以应用更改：

``` bash
systemctl restart network
```

### <span id="5__46"></span>5. 检查配置

使用以下命令来检查新的 IP 配置是否生效：

``` bash
ip addr
```

### <span id="6__53"></span>6. 更新路由（如果需要）

如果你更改了网关，你可能需要更新系统路由。使用以下命令来查看当前路由：

``` bash
ip route
```

如果需要修改路由，你可以使用 `ip route add` 或 `ip route change` 命令。

确保你用的静态 IP 地址没有被网络中的其他设备使用，并且是你的本地网络子网内的有效地址。在对网络配置进行任何更改之前，建议备份原有的配置文件。如果你正在远程访问这台 CentOS 7 机器进行配置，错误的网络设置可能会导致你丢失对机器的访问。在这种情况下，确保有替代的访问方法，例如通过控制台或物理访问来修复配置。
