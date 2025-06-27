# QHV - Plataforma de Conexión Valparaíso

Este proyecto provee una base para una aplicación web que conecta visitantes con habitantes de Valparaíso, Chile. Incluye un backend con Node.js/Express y un frontend con React/TailwindCSS. Ambos módulos son independientes para desplegarse de forma separada.

## Estructura

- **backend/**: servidor Express con autenticación JWT y modelos en MongoDB.
- **frontend/**: aplicación React con TailwindCSS.

## Requisitos

- Node.js 18+
- MongoDB (local o Atlas)

## Instalación rápida

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Notas

El código sirve como base modular para futuras integraciones (pagos, reseñas, etc.). Las funciones de chat y recomendaciones están implementadas de forma sencilla para propósitos de demostración.
