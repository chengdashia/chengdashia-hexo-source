---
title: Windows下使用C++调用海康威视SDK获取实时视频流进行检测
date: 2024-02-28 15:54:45
updated: 2024-02-28 15:54:45
categories:
- C++
tags:
- c++
- 海康威视
- sdk
- 实时监测
csdn: https://blog.csdn.net/m0_49683806/article/details/136324050
disableNunjucks: true
---

> 原文发布于 CSDN：<https://blog.csdn.net/m0_49683806/article/details/136324050>

## <span id="SDK_1"></span>准备海康威视的SDK

### <span id="_2"></span>官网下载

[海康威视开放平台](https://open.hikvision.com/download/5cda567cf47ae80dd41a54b3?type=10)  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/118999644343fd2ec41f56975089159e.png)  
根据自己的开发平台选择SDK下载。本次以`SDK_Win32`为例。

### <span id="_7"></span>下载后解压

里面有开发文档和SDK的动态库文件，有各种开发语言的Demo案列。（可以参考一下他的接口调用）  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/b3d46c167b1a430acde7ad1273c2edc1.png)

## <span id="Vs_2022_10"></span>Vs 2022创建项目

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/3aa3c4f304f6b233780fed2e6acbfcfb.png)  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/4e8de1250dbdcccb1036fb1e689634da.png)  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/b1a58b90c9993fd9776ad1e664526a8b.png)

### <span id="32_14"></span>创建32位的环境

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/eff87376a9309a60b0fd19081e281f97.png)

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/31e362a8496805356cf0112c21916f28.png)  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/06b3df8da2d422f85305c48a66409be9.png)

## <span id="_19"></span>将相关文件复制到工程目录下

将`库文件`文件夹所有文件复制到项目工程下的`dll`文件夹下

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/e0a25abcf161054093b8c5df6f3c6ced.png)

将`头文件`文件夹所有文件复制到项目工程下的`include`文件夹下

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/e4e4066a50095a8c980eca5e3c8502e2.png)  
因为要实现实时视频流的解析。所以还需要一个头文件。

在`CH-HCNetSDKV6.1.9.48_build20230410_win32\Demo示例\2- MFC分功能示例\2- 实时流回调解码获取YUV`  
目录下  
![·](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/4da3a527a6f00b9ab382b7625d4e52f8.png)

将`库文件`文件夹所有`lib`文件复制到项目工程下的`lib`文件夹下

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/ae10acbff20d9d0488ebd891d202c97e.png)

## <span id="SDK_36"></span>工程配置海康威视SDK

> 添加包含目录以及库目录

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/7b96ff1b535a09764582277cff9a3c0b.png)

### <span id="_41"></span>配置包含目录

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/abb094c21d22fbb39d41df194f14c389.png)

### <span id="_45"></span>配置库目录

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/9e3abcb997b056a97db4651aa8677059.png)

### <span id="dll_48"></span>将dll文件添加到环境中

文字内容如下：`path=dll;dll\HCNetSDKCom;%path%`

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/46bbc5df21a6c0a4ec01e54e32982ec2.png)

### <span id="_52"></span>在附加依赖项添加如下内容

HCCore.lib  
GdiPlus.lib  
PlayCtrl.lib  
HCNetSDK.lib  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/bdc3ddeccab5bd8df912ce319a46834d.png)

## <span id="OpenCV_58"></span>工程配置OpenCV

将OpenCV的文件放在工程目录下  
![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/7e16130168865b4807dc94ccb81ee1d8.png)

### <span id="_61"></span>配置工程

#### <span id="_62"></span>配置包含目录

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/4b733883b03384eec93c64caa07e685e.png)

#### <span id="_65"></span>配置库目录

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/69d9519229f166c60ec2c56a7d7f3d2b.png)

## <span id="_68"></span>测试

测试代码

``` cpp
#include <stdio.h>
#include <iostream>
#include "Windows.h"
#include "HCNetSDK.h"
#include <time.h>
using namespace std;

typedef HWND(WINAPI* PROCGETCONSOLEWINDOW)();
PROCGETCONSOLEWINDOW GetConsoleWindowAPI;

void CALLBACK g_ExceptionCallBack(DWORD dwType, LONG lUserID, LONG lHandle, void* pUser)
{
    char tempbuf[256] = { 0 };
    switch (dwType)
    {
    case EXCEPTION_RECONNECT:    //预览时重连
        printf("----------reconnect--------%d\n", time(NULL));
        break;
    default:
        break;
    }
}

void main() {

    //---------------------------------------
    // 初始化
    NET_DVR_Init();
    //设置连接时间与重连时间
    NET_DVR_SetConnectTime(2000, 1);
    NET_DVR_SetReconnect(10000, true);

    //---------------------------------------
    //设置异常消息回调函数
    NET_DVR_SetExceptionCallBack_V30(0, NULL, g_ExceptionCallBack, NULL);

    //---------------------------------------
    // 获取控制台窗口句柄
    HMODULE hKernel32 = GetModuleHandle(L"kernel32");
    GetConsoleWindowAPI = (PROCGETCONSOLEWINDOW)GetProcAddress(hKernel32, "GetConsoleWindow");

    //---------------------------------------
    // 注册设备
    LONG lUserID;

    //登录参数，包括设备地址、登录用户、密码等
    NET_DVR_USER_LOGIN_INFO struLoginInfo = { 0 };
    struLoginInfo.bUseAsynLogin = 0; //同步登录方式
    strcpy_s(struLoginInfo.sDeviceAddress, "192.168.1.64"); //设备IP地址
    struLoginInfo.wPort = 8000; //设备服务端口
    strcpy_s(struLoginInfo.sUserName, "admin"); //设备登录用户名
    strcpy_s(struLoginInfo.sPassword, "thy123456"); //设备登录密码

    //设备信息, 输出参数
    NET_DVR_DEVICEINFO_V40 struDeviceInfoV40 = { 0 };

    lUserID = NET_DVR_Login_V40(&struLoginInfo, &struDeviceInfoV40);
    if (lUserID < 0)
    {
        printf("Login failed, error code: %d\n", NET_DVR_GetLastError());
        NET_DVR_Cleanup();
        return;
    }

    //---------------------------------------
    //启动预览并设置回调数据流
    LONG lRealPlayHandle;
    HWND hWnd = GetConsoleWindowAPI();     //获取窗口句柄
    NET_DVR_PREVIEWINFO struPlayInfo = { 0 };
    struPlayInfo.hPlayWnd = hWnd;         //需要SDK解码时句柄设为有效值，仅取流不解码时可设为空
    struPlayInfo.lChannel = 1;       //预览通道号
    struPlayInfo.dwStreamType = 0;       //0-主码流，1-子码流，2-码流3，3-码流4，以此类推
    struPlayInfo.dwLinkMode = 0;       //0- TCP方式，1- UDP方式，2- 多播方式，3- RTP方式，4-RTP/RTSP，5-RSTP/HTTP
    struPlayInfo.bBlocked = 1;       //0- 非阻塞取流，1- 阻塞取流

    lRealPlayHandle = NET_DVR_RealPlay_V40(lUserID, &struPlayInfo, NULL, NULL);
    if (lRealPlayHandle < 0)
    {
        printf("NET_DVR_RealPlay_V40 error\n");
        NET_DVR_Logout(lUserID);
        NET_DVR_Cleanup();
        return;
    }

    Sleep(10000);
    //---------------------------------------
    //关闭预览
    NET_DVR_StopRealPlay(lRealPlayHandle);
    //注销用户
    NET_DVR_Logout(lUserID);
    //释放SDK资源
    NET_DVR_Cleanup();

    return;
}

```

**IP、账号和密码注意改成自己的！！！**

![在这里插入图片描述](/2024/02/28/Windows下使用C-调用海康威视SDK获取实时视频流进行检测/e9c41f4646f05d27e92a6562d37946d1.png)
