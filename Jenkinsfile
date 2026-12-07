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
                sh 'docker --version'
                sh 'docker compose version'
            }
        }

        stage('Detect Compose Project') {
            steps {
                script {
                    env.COMPOSE_PROJECT_NAME = sh(
                        script: '''
                            if docker container inspect pharmago-db >/dev/null 2>&1; then

                                PROJECT=$(docker inspect pharmago-db \
                                    --format '{{index .Config.Labels "com.docker.compose.project"}}')

                                if [ -z "$PROJECT" ] || [ "$PROJECT" = "<no value>" ]; then
                                    echo "Existing database is not managed by Compose" >&2
                                    exit 1
                                fi

                                echo "$PROJECT"
                            else
                                echo "pharmago"
                            fi
                        ''',
                        returnStdout: true
                    ).trim()

                    echo "Compose project: ${env.COMPOSE_PROJECT_NAME}"
                }
            }
        }

        stage('Validate Configuration') {
            steps {
                sh 'docker compose config --quiet'
            }
        }

        stage('Build') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d --wait'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    docker compose ps

                    ADDRESS=$(docker compose port frontend 80)
                    PORT=${ADDRESS##*:}

                    curl --fail --retry 10 \
                        --retry-delay 3 \
                        --retry-connrefused \
                        "http://localhost:$PORT/"

                    curl --fail --retry 10 \
                        --retry-delay 3 \
                        --retry-connrefused \
                        "http://localhost:$PORT/api/health"
                '''
            }
        }
    }

    post {
        success {
            echo 'PharmaGo pipeline completed successfully!'
        }

        failure {
            echo 'PharmaGo pipeline failed!'
            sh 'docker compose ps || true'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}