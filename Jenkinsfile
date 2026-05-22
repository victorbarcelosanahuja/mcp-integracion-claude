pipeline {
    agent any

    stages {
        stage('Descargar código') {
            steps {
                echo 'Descargando la última versión desde GitHub...'
                checkout scm
            }
        }
        stage('Validar Entorno') {
            steps {
                echo 'Validando que el entorno de desarrollo sea correcto...'
                sh 'node -v'
                sh 'npm -v'
            }
        }
        stage('Desplegar en Entorno RA5') {
            steps {
                echo 'Actualizando los archivos del servidor local...'
                sh 'ls -la'
            }
        }
    }
}
