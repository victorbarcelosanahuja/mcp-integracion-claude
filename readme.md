# 🎮 BioMetric GameLobby FullStack

[![Laravel](https://img.shields.io/badge/Laravel-11.x-FF2D20?logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com)

Plataforma FullStack para la gestión de jugadores, lobbies en tiempo real y análisis biométrico de emociones. Este sistema combina la potencia de **Laravel Reverb** para la comunicación bidireccional, **Visión Artificial** para seguridad biométrica, y una **arquitectura moderna y desacoplada** pensada para escalar.

---

## ✨ Características Principales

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

## 🏗️ Arquitectura y Tecnologías Clave

El desarrollo de este sistema se apoya en dos pilares fundamentales de infraestructura backend para garantizar un flujo de trabajo profesional y un sistema resiliente:

### Asistencia de IA Integrada (Model Context Protocol - MCP)
Para la automatización de tareas de desarrollo y gestión del código, el entorno local está integrado con **Claude Code** utilizando el estándar MCP.
* **GitHub Integration:** El asistente de IA tiene acceso controlado al repositorio. Es capaz de analizar el contexto del código, crear *issues* detalladas y gestionar el flujo de trabajo.
* **Gestión por CLI:** Todo el control de la IA se realiza directamente desde la terminal del sistema, permitiendo revisar y validar las propuestas antes de ejecutarse.

### Sistema de Eventos Asíncronos (RabbitMQ)
Para evitar cuellos de botella en el backend (Laravel) y desacoplar los distintos servicios, implementamos mensajería asíncrona mediante **RabbitMQ** (ejecutado vía Docker).
* **Desacoplamiento:** Los módulos pesados (como el *tracker* de emociones o notificaciones) no bloquean el hilo principal. Se publican eventos consumidos en segundo plano.
* **Exchange Configurado:** `exchange` de tipo *direct* llamado `game_events` como enrutador principal para eventos (ej: `player.joined`, `emotion.detected`).
* **Monitorización IA:** El servidor MCP de RabbitMQ permite a la IA leer el estado de las colas en tiempo real desde la terminal.

---

## 🛠️ Stack Tecnológico

* **Backend:** PHP 8.3+ (Laravel 11)
* **Frontend:** React + Inertia.js
* **Real-Time:** Laravel Reverb (WebSockets nativos)
* **Base de Datos:** PostgreSQL
* **IA/ML:** Python (Servicio externo de análisis facial)
* **Infraestructura:** Docker & Docker Compose (Sail)

---

## 🚀 Instalación y Despliegue

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/victorbarcelosanahuja/BioMetric-GameLobby-FullStack.git
   cd BioMetric-GameLobby-FullStack