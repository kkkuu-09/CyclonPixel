#!/bin/bash
# 自动部署脚本
# 服务器密码 Abc123654

# 测试服务器地址 密码root
HOST=192.168.16.41
# 项目包名
PACKAGE=check-service
# 项目路径
WORKSPACE=/usr/local/project/
ENV=$NODE_ENV

echo $ENV
if [[ $ENV = 'production' ]]; then
  # 生产部署(未定义生产服务器)
  # HOST=124.71.73.130
  # WORKSPACE=/usr/local/project/record
  # PACKAGE=dist
  echo '生产环境部署中'
  # echo 'npm run build' 
  # echo 'build for :' $HOST ' server'
  # npm run build
else 
  # 默认测试部署
  echo '测试环境部署中'
  # echo 'npm run build test'
  npm run build
fi


cd ./dist
echo `zip -r $PACKAGE.zip ./*`  # 打包源代码文件
echo `mv ./$PACKAGE.zip ../`
cd ..

echo `scp -r ./$PACKAGE.zip root@$HOST:$WORKSPACE`   # 复制源代码文件到服务器上
echo `ssh root@$HOST "cd $WORKSPACE; rm -rf $PACKAGE.back; mv $PACKAGE $PACKAGE.back; unzip $PACKAGE.zip -d ./$PACKAGE; rm -f $PACKAGE.zip"`

echo `rm -f ./$PACKAGE.zip`
echo '打包文件传输完毕，请重启pm2内的服务'