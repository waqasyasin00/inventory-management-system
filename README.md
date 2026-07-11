# Enterprise Inventory & Order Management System

## Installation Guide

### Backend Server Installation
Navigate to the server directory and install the required native dependencies:
```bash
cd server
npm install
Frontend Client Installation
Navigate to the client directory and install the required user interface packages:

Bash
cd ../client
npm install
Execution Guide
Running Backend Server Locally
To start the Node.js Express server backend environment, run:

Bash
cd server
node server.js
Running Frontend Client Locally
To launch the Vite React user interface application locally, run:

Bash
cd client
npm run dev
Open your browser and navigate to: http://localhost:5173/

Docker Infrastructure Setup
This application is fully containerized and configured for automated multi-container orchestration. The repository contains optimized production environments ready for deployment.

Pre-configured Files Available:
server/Dockerfile: Standard configuration setup for the Node.js API engine.

client/Dockerfile: Multi-stage build process for serving compiled React static assets.

docker-compose.yml: Master orchestration matrix linking Frontend, Backend, and MongoDB local network volumes.

Production Execution Command:
To build and run the entire enterprise production stack automatically with a single command, execute the following from the root directory:

Bash
docker compose up --build