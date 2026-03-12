# 🍗 Pollería D' Elí - Sistema de Gestión de Reservas e Inventario (React + POO)

Proyecto desarrollado para la **Escuela de Tecnología**, enfocado en la automatización de procesos de reserva de mesas y gestión de personal para un restaurante.

---

## 📋 Configuración del Entorno de Desarrollo (Requisitos)

Antes de ejecutar la aplicación, asegúrese de tener instalado en su sistema:
- **Node.js**: Versión 18.0 o superior ([Descargar aquí](https://nodejs.org/)).
- **NPM**: Gestor de paquetes (incluido con Node.js).
- **Git**: Para el control de versiones local y remoto.

---

## 🚀 Pasos para Instalar y Ejecutar la Aplicación

### 1. Clonar el repositorio
Desde su terminal (bash, powershell o CMD), ejecute:
```bash
git clone https://github.com/TU_USUARIO/proyectoweb2026-polleria.git
cd proyectoweb2026
```

### 2. Instalar dependencias del proyecto
Este paso descargará todas las librerías necesarias (React, Bootstrap, etc.) listadas en el `package.json`:
```bash
npm install
```

### 3. Iniciar el Servidor de Datos (Backend Simulado)
La aplicación utiliza un servidor simulado con `json-server` para la persistencia de datos (usuarios, menú, reservas). **Debe mantener esta terminal abierta**:
```bash
npm run backend
```
> *El servidor de datos se ejecutará en http://localhost:4000*

### 4. Iniciar la Aplicación React (Frontend)
Abra una **segunda terminal** en la misma carpeta y ejecute:
```bash
npm start
```
> *La aplicación se abrirá automáticamente en http://localhost:3000*

---

## 🧪 Pasos para Probar la Aplicación

### A. Prueba de Usuario (Cliente)
1.  Navegue a la sección **"Carta"** para visualizar el menú dinámico.
2.  Agregue platos al carrito de compras.
3.  Vaya a **"Reservas"** y elija una mesa en el mapa interactivo. El sistema validará que no haya conflictos de horario.

### B. Prueba de Administrador (Dashboard)
1.  Inicie sesión con las credenciales de administrador (revisar `db.json` o usar `admin@deli.com` / `admin123`).
2.  Acceda al **"Panel de Control"**.
3.  **Gestión de Personal:** Intente editar o eliminar un empleado. El sistema validará la acción mediante el **Protocolo de Seguridad POO**.

---

## 🏛️ Arquitectura y Tecnologías Aplicadas

- **React 18/19**: Uso de **Hooks** (`useState`, `useEffect`, `useCallback`) y **Context API** para el manejo de estado global.
- **POO (Programación Orientada a Objetos)**: Implementación de clases con **Herencia** y **Polimorfismo** para el control de permisos de seguridad (`src/Utils/SecurityModel.js`).
- **Persistencia REST**: Comunicación asíncrona mediante `Fetch API` con un backend basado en JSON.
- **Diseño Responsive**: Interfaz adaptativa construida con **React-Bootstrap** para dispositivos móviles y escritorio.

---

## 🛠️ Estructura del Proyecto

```text
src/
├── Components/    # Componentes de interfaz (Dashboard, Menu, Reservas)
├── Context/       # GlobalContext para estado compartido
├── Utils/         # Lógica de seguridad (POO) y validación de reservas
├── Data/          # Archivos de respaldo locales
└── App.js         # Enrutamiento principal
```

---
**Nota para el docente:** Este proyecto incluye permisos de lectura públicos en GitHub para facilitar la evaluación del código fuente y la documentación técnica.
