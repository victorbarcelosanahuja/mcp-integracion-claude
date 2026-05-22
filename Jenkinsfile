pipeline {
    agent any

    stages {
        stage('Descargar código') {
            steps {
                echo 'Descargando la última versión desde GitHub...'
                checkout scm
            }
        }

        stage('Validar PHP / Entorno') {
            steps {
                echo 'Validando herramientas del entorno de automatización...'
                // Comprobamos herramientas que Jenkins SÍ tiene instaladas dentro
                sh 'git --version'
                sh 'java --version'
            }
        }

        stage('Desplegar en Entorno RA5') {
            steps {
                echo 'Simulando copia automatizada de archivos al entorno de producción...'
                sh 'ls -la'
                echo '¡Pipeline completado con éxito!'
            }
        }
    }
}