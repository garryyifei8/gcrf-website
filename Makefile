# GCRF Website — Linux 部署 Makefile
# 用法: make all（一键部署）或单独执行各目标

# ========== 可配置变量 ==========
DEPLOY_DIR    = /var/www/gcrf-website
NGINX_CONF    = /etc/nginx/sites-available/gcrf-website
DOMAIN        = www.szsdhjt.com
PORT          = 80

# ========== 内部变量 ==========
DIST_DIR      = dist
TEMPLATE      = nginx.conf.template

.PHONY: all install build deploy clean setup-nginx restart-nginx

all: install build deploy restart-nginx

install:
	npm install

build:
	npm run build

deploy:
	sudo mkdir -p $(DEPLOY_DIR)
	sudo rsync -av --delete $(DIST_DIR)/ $(DEPLOY_DIR)/

clean:
	rm -rf $(DIST_DIR) node_modules

setup-nginx:
	sed -e 's|{{DOMAIN}}|$(DOMAIN)|g' \
	    -e 's|{{PORT}}|$(PORT)|g' \
	    -e 's|{{DEPLOY_DIR}}|$(DEPLOY_DIR)|g' \
	    $(TEMPLATE) | sudo tee $(NGINX_CONF) > /dev/null
	sudo ln -sf $(NGINX_CONF) /etc/nginx/sites-enabled/
	sudo nginx -t

restart-nginx:
	sudo systemctl restart nginx
