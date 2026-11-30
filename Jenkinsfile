
pipeline {
    agent {
        label 'docker-agent'
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Docker') {
            steps {
                sh 'docker --version'
                sh 'docker compose version'
            }
        }

        stage('Build') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose ps'
                sh '''
                    curl --fail --retry 10 \
                    --retry-delay 3 --retry-connrefused \
                    http://localhost:8080/api/health
                '''
            }
        }
    }

    post {
        success {
            echo 'PharmaGo deployed successfully!'
        }

        failure {
            echo 'PharmaGo pipeline failed!'
        }
    }
}
