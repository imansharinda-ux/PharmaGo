pipeline {
    agent {
        label 'rootless-docker'
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Docker') {
            steps {
                sh '''
                    whoami
                    docker context show
                    docker --version
                    docker compose version
                '''
            }
        }

        stage('Validate Configuration') {
            steps {
                sh 'docker compose config --quiet'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t pharmago-backend:ci-$BUILD_NUMBER ./backend'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t pharmago-frontend:ci-$BUILD_NUMBER ./frontend'
            }
        }
    }

    post {
        success {
            echo 'PharmaGo CI pipeline completed successfully!'
        }
        failure {
            echo 'PharmaGo CI pipeline failed!'
        }
        always {
            sh 'docker image rm pharmago-backend:ci-$BUILD_NUMBER pharmago-frontend:ci-$BUILD_NUMBER || true'
        }
    }
}
