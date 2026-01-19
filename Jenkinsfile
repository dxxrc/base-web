pipeline {
  agent any

  environment {
    NGINX_DIR = "/usr/share/nginx/html/base-web"
    DIST_DIR  = "dist"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install') {
      steps {
        sh '''
          set -e
          node -v
          npm -v
          npm ci || npm install
        '''
      }
    }

    stage('Build') {
      steps {
        sh '''
          set -e
          npm run build
          test -d ${DIST_DIR}
        '''
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          set -e
          sudo mkdir -p ${NGINX_DIR}
          sudo rm -rf ${NGINX_DIR}/*
          sudo cp -rf ${DIST_DIR}/* ${NGINX_DIR}/
          sudo nginx -t
          sudo systemctl reload nginx
        '''
      }
    }
  }
}
