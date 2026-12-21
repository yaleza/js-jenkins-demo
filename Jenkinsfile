pipeline {
    agent { label 'laptop-demo' }
    options { skipDefaultCheckout() }
    stages {
        stage('Checkout') {
            steps {
                deleteDir()
                checkout scm
            }
        }
        stage('Install dependencies') {
            steps {
                sh 'node --version && npm --version'
                sh 'if [ -f package-lock.json ]; then npm ci; else npm install; fi'
            }
        }
        stage('Run tests') {
            steps {
                sh 'npm test'
            }
        }
    }
    post {
        always {
            script {
                if (fileExists('test-results/junit.xml')) {
                    junit 'test-results/junit.xml'
                }
                if (fileExists('allure-results')) {
                    allure results: [[path: 'allure-results']]
                }
            }
        }
    }
}
