# 🎵 Gestión de Cantantes - Full Stack Application

Sistema completo de gestión de cantantes con autenticación JWT, CRUD completo y consultas con IA en lenguaje natural.

## 🚀 Características

### Backend (NestJS)

- ✅ Autenticación JWT
- ✅ CRUD completo de cantantes
- ✅ Consultas con IA en lenguaje natural
- ✅ Validación de datos
- ✅ Almacenamiento en memoria

### Frontend (React)

- ✅ Pantalla de Login con JWT
- ✅ Dashboard interactivo
- ✅ Tabla de cantantes con CRUD
- ✅ Sección de consultas con IA
- ✅ Diseño moderno con glassmorphism
- ✅ Tema oscuro premium

### Docker

- ✅ Dockerfile para backend
- ✅ Dockerfile para frontend
- ✅ docker-compose para toda la solución

## 📋 Requisitos

- Docker y Docker Compose
- Node.js 18+ (para desarrollo local)
- npm o yarn

## 🐳 Instalación con Docker (Recomendado)

### 1. Clonar el repositorio

```bash
cd prueba_tecnica
```

### 2. Levantar la aplicación

```bash
docker-compose up --build
```

### 3. Acceder a la aplicación

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000

### 4. Detener la aplicación

```bash
docker-compose down
```

## 💻 Instalación Local (Desarrollo)

### Backend

```bash
cd backend
npm install
npm run start:dev
```

El backend estará disponible en http://localhost:3000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en http://localhost:5173

## 🔐 Autenticación

Para acceder al sistema, usa las siguientes credenciales:

- **Usuario**: admin@admin.com
- **Contraseña**: prueba123

## 📊 API Endpoints

### Autenticación

- `POST /auth/login` - Iniciar sesión

### Cantantes

- `GET /singers` - Listar todos los cantantes
- `GET /singers/:id` - Obtener cantante por ID
- `POST /singers` - Crear nuevo cantante
- `PUT /singers/:id` - Actualizar cantante
- `DELETE /singers/:id` - Eliminar cantante
- `POST /singers/query` - Consulta con IA

## 🤖 Consultas con IA

El sistema permite hacer consultas en lenguaje natural sobre los cantantes. Ejemplos:

- "Muéstrame cantantes de rock mayores de 30"
- "Cantantes menores de 25 años"
- "cantantes de pop"
- "entre 20 y 40 años"
- "mayores de 35"

### Patrones soportados:

- **Género musical**: rock, pop, reggae, jazz, blues, metal, rap, etc.
- **Edad mayor que**: "mayores de X", "más de X", "over X"
- **Edad menor que**: "menores de X", "menos de X", "under X"
- **Edad exacta**: "de X años", "X years old"
- **Rango de edad**: "entre X y Y años"

## 🎨 Estructura del Proyecto

```
prueba_tecnica/
├── backend/
│   ├── src/
│   │   ├── auth/           # Módulo de autenticación
│   │   ├── singers/        # Módulo de cantantes
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Páginas (Login, Dashboard)
│   │   ├── services/       # API service
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🎯 Modelo de Datos

### Singer (Cantante)

```typescript
{
  id: number;
  nombre: string;
  edad: number;
  generoMusical: string;
}
```

## 🔧 Tecnologías Utilizadas

### Backend

- NestJS
- JWT (JSON Web Tokens)
- Passport
- Class Validator
- TypeScript

### Frontend

- React 18
- React Router
- Axios
- Vite
- CSS moderno con glassmorphism

### DevOps

- Docker
- Docker Compose
- Nginx

## 📝 Datos de Ejemplo

El sistema viene precargado con cantantes de ejemplo:

- Freddie Mercury (Rock, 45 años)
- Shakira (Pop, 47 años)
- Bob Marley (Reggae, 36 años)
- Billie Eilish (Pop, 22 años)
- Metallica (Rock, 40 años)

## 🎨 Características de Diseño

- ✨ Tema oscuro premium
- 🌈 Gradientes vibrantes
- 💎 Efectos de glassmorphism
- 🎭 Animaciones suaves
- 📱 Diseño responsive
- ⚡ Micro-interacciones

## 🚀 Comandos Útiles

### Docker

```bash
# Construir y levantar
docker-compose up --build

# Levantar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down

# Limpiar todo (incluyendo volúmenes)
docker-compose down -v
```

### Desarrollo

```bash
# Backend
cd backend
npm run start:dev

# Frontend
cd frontend
npm run dev

# Build de producción
npm run build
```

## 📄 Licencia

MIT

## 👨‍💻 Autor

Prueba Técnica - Full Stack Developer
