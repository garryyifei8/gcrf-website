# 阿里云服务器部署指南

本文档说明如何从零开始在阿里云 ECS 上部署 GCRF 官网（Astro 静态站点 + Nginx）。

---

## 目录

1. [购买云服务器](#1-购买云服务器)
2. [服务器初始配置](#2-服务器初始配置)
3. [安装运行环境](#3-安装运行环境)
4. [首次部署](#4-首次部署)
5. [域名解析](#5-域名解析)
6. [HTTPS 配置（可选）](#6-https-配置可选)
7. [日常更新](#7-日常更新)
8. [常见问题](#8-常见问题)

---

## 1. 购买云服务器

### 1.1 登录阿里云控制台

访问 https://ecs.console.aliyun.com ，使用阿里云账号登录。

### 1.2 创建实例

点击 **创建实例**，按以下建议选择配置：

| 配置项 | 推荐选择 |
|--------|----------|
| 付费模式 | 包年包月（长期使用更划算） |
| 地域 | 华南（深圳）或华东（上海），靠近目标用户 |
| 实例规格 | ecs.t6-c1m1.large（2 vCPU / 2 GiB）或更高 |
| 操作系统 | Ubuntu 22.04 LTS 64位 |
| 系统盘 | ESSD 40 GiB |
| 公网带宽 | 按固定带宽，5 Mbps 起步 |

### 1.3 安全组配置

创建实例时设置安全组，开放以下端口：

| 端口 | 用途 |
|------|------|
| 22   | SSH 远程登录 |
| 80   | HTTP |
| 443  | HTTPS |

### 1.4 设置登录凭证

推荐选择 **密钥对** 登录。如果没有密钥对，在控制台创建一个并下载私钥文件（`.pem`）。

---

## 2. 服务器初始配置

### 2.1 SSH 连接服务器

```bash
# 使用密钥对连接（替换为你的 IP 和密钥路径）
ssh -i ~/.ssh/your-key.pem root@<服务器公网IP>
```

### 2.2 系统更新

```bash
apt update && apt upgrade -y
```

### 2.3 创建部署用户（推荐，避免用 root 日常操作）

```bash
adduser deploy
usermod -aG sudo deploy

# 复制 SSH 密钥到新用户
mkdir -p /home/deploy/.ssh
cp ~/.ssh/authorized_keys /home/deploy/.ssh/
chown -R deploy:deploy /home/deploy/.ssh
```

后续操作切换到 deploy 用户：

```bash
su - deploy
```

---

## 3. 安装运行环境

### 3.1 安装 Nginx

```bash
sudo apt install -y nginx
sudo systemctl enable nginx
```

### 3.2 安装 Node.js

使用 NodeSource 安装 Node.js 20 LTS：

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

验证安装：

```bash
node -v   # v20.x.x
npm -v    # 10.x.x
```

### 3.3 安装 Git

```bash
sudo apt install -y git
```

### 3.4 安装 rsync（通常已预装）

```bash
sudo apt install -y rsync
```

### 3.5 安装 Make（通常已预装）

```bash
sudo apt install -y make
```

---

## 4. 首次部署

### 4.1 克隆项目

```bash
cd ~
git clone <你的仓库地址> gcrf-website
cd gcrf-website
```

> 如果是私有仓库，需要先配置 SSH Key 或 Personal Access Token。

### 4.2 检查 Makefile 配置

打开 `Makefile`，确认顶部变量是否需要修改：

```makefile
DEPLOY_DIR    = /var/www/gcrf-website    # 部署目录
NGINX_CONF    = /etc/nginx/sites-available/gcrf-website
DOMAIN        = www.szsdhjt.com          # 你的域名
PORT          = 80
```

### 4.3 安装 Nginx 配置

```bash
make setup-nginx
```

此命令会：
- 从模板生成 Nginx 配置文件
- 放入 `/etc/nginx/sites-available/`
- 创建软链到 `sites-enabled`
- 运行 `nginx -t` 验证配置

### 4.4 一键构建部署

```bash
make all
```

此命令依次执行：`install` → `build` → `deploy` → `restart-nginx`

### 4.5 验证

```bash
curl -I http://localhost
```

应看到 `200 OK` 响应。

---

## 5. 域名解析

### 5.1 在阿里云 DNS 控制台添加记录

访问 https://dns.console.aliyun.com ，为你的域名添加解析记录：

| 记录类型 | 主机记录 | 记录值 |
|----------|----------|--------|
| A | www | `<服务器公网IP>` |
| A | @ | `<服务器公网IP>` |

解析生效后（通常几分钟），浏览器访问 `http://www.szsdhjt.com` 即可看到站点。

### 5.2 ICP 备案

在中国大陆使用 80/443 端口提供 Web 服务，域名必须完成 ICP 备案。在阿里云控制台 → **ICP 备案** 中提交申请，审批周期约 1-2 周。

---

## 6. HTTPS 配置（可选）

使用 Let's Encrypt 免费证书：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d www.szsdhjt.com -d szsdhjt.com
```

Certbot 会自动修改 Nginx 配置并设置证书自动续期。

---

## 7. 日常更新

在服务器上执行以下命令即可完成更新：

```bash
cd ~/gcrf-website
git pull
make all
```

三条命令完成：拉取最新代码 → 安装依赖 → 构建 → 部署 → 重启 Nginx。

### 自动化更新（可选）

可以将上述步骤写成脚本 `deploy.sh`，或配合 Git Webhook / GitHub Actions 实现推送后自动部署。

---

## 8. 常见问题

### Q: `make build` 报内存不足

小规格实例可添加 Swap：

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### Q: `nginx -t` 报 `sites-enabled` 目录不存在

```bash
sudo mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled
```

并确保 `/etc/nginx/nginx.conf` 中有：

```nginx
include /etc/nginx/sites-enabled/*;
```

### Q: 访问域名显示 Nginx 默认页面

删除默认配置：

```bash
sudo rm /etc/nginx/sites-enabled/default
sudo systemctl restart nginx
```

### Q: 权限错误 Permission denied

确认部署目录权限：

```bash
sudo chown -R www-data:www-data /var/www/gcrf-website
```
