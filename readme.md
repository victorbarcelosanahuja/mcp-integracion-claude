# BioMetric-GameLobby-FullStack 

[![Laravel](https://img.shields.io/badge/Laravel-11.x-FF2D20?logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com)

Infraestructura de gaming de alto rendimiento orientada a eventos. Este sistema combina la potencia de **Laravel Reverb** para la comunicación bidireccional en tiempo real y **Visión Artificial** para la seguridad biométrica y el análisis de experiencia de usuario.

---

## Características Principales

### 1. Seguridad Biométrica Facial
* **Módulo de Verificación:** Sistema de acceso protegido por reconocimiento facial mediante IA.
* **Pipeline de Validación:** Integración de servicios de Python/Flask para el análisis de frames en tiempo real antes de permitir el acceso al Dashboard.

### 2. Lobby Real-Time (Full-Duplex)
* **Gestión de Catálogo:** Actualización instantánea de juegos mediante WebSockets.
* **Sistema de Comentarios:** Comunicación entre usuarios en tiempo real con latencia mínima gracias a **Laravel Reverb**.
* **Arquitectura Orientada a Eventos:** Uso de *Broadcasting* y *Queue Workers* para asegurar la escalabilidad.

### 3. Emotion Tracker & UX Analysis
* **Monitoreo de Gameplay:** Análisis de sentimientos del usuario mientras juega mediante visión por computadora.
* **Feedback Inmediato:** Visualización de estados emocionales (Felicidad, Sorpresa, Neutral, etc.) integrada en la UI.

### 4. Gameplay Experience Optimizado
* **Cinema Mode:** Vista expandida para una inmersión total.
* **Input Control:** Bloqueo dinámico de scroll nativo para optimizar el uso de controles por teclado en juegos web.

---

## Stack Tecnológico

* **Backend:** PHP 8.3+ (Laravel 11)
* **Frontend:** React + Inertia.js
* **Real-Time:** Laravel Reverb (WebSockets nativos)
* **Base de Datos:** PostgreSQL
* **IA/ML:** Python (Servicio externo de análisis facial)
* **Infraestructura:** Docker & Docker Compose (Sail)

---

## Instalación y Despliegue

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/victorbarcelosanahuja/BioMetric-GameLobby-FullStack.git](https://github.com/victorbarcelosanahuja/BioMetric-GameLobby-FullStack.git)
   cd BioMetric-GameLobby-FullStack