---
title: "Virtual Box"
sidebar:
  order: 20
  label: "VirtualBox"
---

## Installation

1. Download VirtualBox from **[https://www.virtualbox.org/wiki/Downloads](https://www.virtualbox.org/wiki/Downloads)** or go to Google and search for **VirtualBox download**.
2. Select the appropriate VirtualBox installation for your host system.

![](/0x636a/xbook-assets/image%20\(198\).png)

3. Don't forget to download the extension pack as well. This will allow us to use the NVME feature (If you are using an NVME SSD)

![](/0x636a/xbook-assets/image%20\(199\).png)

4. Run the VirtualBox setup and hit Next until you finished the installation (We are just using the default configurations).
5. Install the VirtualBox extension pack. Just hit Accept and hit Next to finish the installation.

## Post Installation Setup

### **Setting up VBoxManage Variable Path**

I would like to have the capability to utilize VBoxManage to make changes on my VirtualBox configuration via terminal. This will allow us to make changes on VirtualBox if the option is not available via the GUI.

1. To check if VBoxManage is installed open a terminal and type **VBoxManage --version**. If it did not show any version number just like below, then it is not yet configured on your host machine.

![](/0x636a/xbook-assets/image%20\(84\).png)

2. On your windows computer, open a run command (Window keys + R) and type **sysdm.cpl** to open System Properties.

![](/0x636a/xbook-assets/image%20\(201\).png)

3. Then on the **System Properties,** go to **Advanced**>**Environmental Variables.**

![](/0x636a/xbook-assets/image%20\(81\).png)

4. On the Environment Variables > Click **New** and on the **Variable Name** type **Path**

![](/0x636a/xbook-assets/image%20\(202\).png)

5. On the **Variable value** we will use the **Browse Directory** to fill up that information. Click Browse Directory and go to the path **C:\Program Files\Oracle\VirtualBox** and click **OK**&#x20;

![](/0x636a/xbook-assets/image%20\(86\).png)

6. Once added restart your terminal if open and run the **VBoxManage --version** just like earlier and it show the appropriate version number.

### Enabling Headless Mode on VirtualBox Globally

We want to enable the headless mode by default. It will make things easier if we want to switch between virtual machines and keep them running in the background without the clutter of having all the virtual machine windows open.

1. Open terminal and type the following command below

   ```powershell
   VBoxManage setproperty defaultfrontend headless
   ```
2. Now when you start a virtual machine, you don't need to specifically start it on headless mode all you have to is to click start and it will launch in headless mode by default. When you close the virtual machine window it will give you an option to continue running the VM on the background.

![](/0x636a/xbook-assets/image%20\(200\).png)

## Isolate NAT Network Setup

On my setup I used an isolate NAT Network for added security for example to avoid malware spreading to my own physical network

1. On **VirtualBox** go to **File**>**Tools**>**Network Manager**
2. Select **NAT Networks**

![](/0x636a/xbook-assets/image%20\(68\).png)

3. Under General Options setup your preferred NAT Network name and IPv4 Prefix. In my case I am using a Class A IP Address.

**Note:** You can use any IP Address you want as long it is a valid IP. Also, the Default gateway of this network is the first IP on the subnet in my case my default gateway is 10.10.2.1.

## Kali Linux Installation

We can easily spawn a Kali Linux VM in seconds by downloading the VDI from the official site and opening it in VirtualBox. But here I proceed on installing the Kali Linux manually on my VirtualBox and made customizations along the way.

### Downloading Kali from the Kali Linux Office Website

1. Go to [https://www.kali.org/](https://www.kali.org/) and click Download

![](/0x636a/xbook-assets/image%20\(88\).png)

2. Select Installer Images

![](/0x636a/xbook-assets/image%20\(89\).png)

3. Click the download button on the Installer Image Card

![](/0x636a/xbook-assets/image%20\(90\).png)

### Preparing VirtualBox for Kali VM

1. On VirtualBox click **New**

![](/0x636a/xbook-assets/image%20\(91\).png)

2. Under **Create Virtual Machine** > **Name and Operating System** enter the following configuration

   * Name: Kali
   * Folder: \<Don't change to use default folder or select your preferred folder for VM location>
   * ISO Image:  \<Path where you downloaded the ISO file from Kali website>
   * Type: Linux
   * Subtype: Ubuntu
   * Version: Ubuntu (64-bit)

![](/0x636a/xbook-assets/image%20\(92\).png)

3. Select **Hardware** and set the **Base Memory** and **Processors** to the following configuration:

   * **Base Memory:** 4096 mb ----> On my setup I used 8192 mb but 4096 should be enough
   * **Processors:** 2 ----> This is the sweet spot as per other users

![](/0x636a/xbook-assets/image%20\(93\).png)

4. Select **Hard Disk** and set your disk space size. The recommended from Kali Linux is 20gb but here I will be setting up at least 40gb.

   * **Hard Disk File Location and Size:** 40gb | Keep the location default or select your preferred path
   * **Hard Disk File Type and Variant:** Pre-allocate Full Size

![](/0x636a/xbook-assets/image%20\(94\).png)

5. Click **Finish** to complete your Kali installation
