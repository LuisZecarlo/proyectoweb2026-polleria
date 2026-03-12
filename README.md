# Pollería D' Elí - Sistema de Gestión de Reservas e Inventario

Proyecto desarrollado para la Escuela de Tecnología, orientado a la automatización de procesos operativos en un establecimiento de comida rápida. El sistema integra la gestión de reservas de mesas, administración de catálogo de productos y control de acceso de personal.

---

## Configuración del Entorno de Desarrollo

Para la correcta ejecución del sistema en un entorno local, se requiere el cumplimiento de los siguientes requisitos técnicos:

- **Node.js**: Versión 25.2.0.
- **NPM**: Gestor de paquetes oficial de Node.js.
- **Git**: Sistema de control de versiones.

---

## Guía de Instalación y Ejecución

### 1. Clonación del Repositorio
Para obtener una copia local del proyecto, ejecute el siguiente comando en su terminal:
```bash
git clone https://github.com/LuisZecarlo/proyectoweb2026-polleria.git
cd proyectoweb2026
```

### 2. Instalación de Dependencias
Descargue los módulos necesarios especificados en el archivo de configuración package.json:
```bash
npm install
```

### 3. Despliegue del Servidor de Datos (Backend)
El sistema emplea json-server para la persistencia de datos. Inicie el servicio con el siguiente comando:
```bash
npm run backend
```
*Nota: El servicio de datos operará en el puerto 4000.*

### 4. Ejecución de la Aplicación (Frontend)
Inicie el servidor de desarrollo de React en una terminal independiente:
```bash
npm start
```
*Nota: La interfaz de usuario estará disponible en el puerto 3000.*

---

## Protocolos de Prueba del Sistema

### Validación de Usuario Cliente
- Acceso al catálogo dinámico para la visualización de productos y precios.
- Selección de productos y gestión del carrito de compras.
- Registro de reserva de mesa mediante interfaz interactiva, con validación automática de disponibilidad horaria.

### Validación de Administración
- Autenticación mediante credenciales de administrador (referencia en db.json).
- Acceso al panel de control centralizado.
- Gestión de personal: Pruebas de edición y eliminación de registros protegidas mediante el protocolo de seguridad POO.

---

## Arquitectura y Tecnologías Implementadas

- **Librería Base**: React.
- **Gestión de Estado**: Hooks (useState, useEffect, useCallback) y Context API.
- **Seguridad y Lógica de Negocio**: Implementación de Programación Orientada a Objetos (POO) con estructuras de Herencia y Polimorfismo para el control de permisos (src/Utils/SecurityModel.js).
- **Interfaz de Usuario**: Diseño adaptativo (Responsive Design) basado en el framework React-Bootstrap.
- **Persistencia**: Comunicación asíncrona vía Fetch API con servidor REST local.

---

## Estructura de Directorios

```text
src/
├── Components/    # Módulos de interfaz de usuario
├── Context/       # Gestión del estado global
├── Utils/         # Lógica de seguridad POO y utilitarios
├── Data/          # Copias de seguridad de datos
└── App.js         # Configuración de rutas principales
```

---

