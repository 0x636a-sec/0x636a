---
title: "DNS Server with Bind9"
sidebar:
  order: 10
  label: "Overview"
---

In an effort to simulate the internet infrastructure, I've built a self-contained environment that integrates both authoritative and recursive DNS servers. This virtual production system allows me to emulate a real-world network setup while exploring ethical hacking, advanced network security, and DNS architecture—all without relying on live production servers. This setup not only deepens my understanding of core internet protocols but also offers a safe space for experimentation and learning.

## Why run a private DNS server?

A locally managed DNS service provides control over DNS records and configurations without depending on third-party resolvers. It also supports a self-contained learning environment for services such as Postfix, Dovecot, and Nginx, without relying on live production DNS infrastructure.

## Requirements

* 2x Alpine Linux server with 512mb ram, 10GB HDD and 1 vCPU with your preferred **FQDN** (Fully Qualified Domain Name) e.g. **ns1.aidentrix.lan** and **dns.aidentrix.lan**

![](/0x636a/xbook-assets/image%20\(217\).png)
