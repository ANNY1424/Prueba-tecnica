# 🚀 Instalación para Producción

## Requisitos

- **Docker** y **Docker Compose** instalados ([Descargar aquí](https://www.docker.com/))

## 📥 Pasos de Instalación

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd prueba_tecnica
```

### 2. Levantar la aplicación

```bash
docker-compose up --build -d
```

Esto construirá y levantará ambos contenedores (backend y frontend) en segundo plano.

### 3. Verificar que los contenedores estén corriendo

```bash
docker-compose ps
```

Deberías ver:

- `singers-backend` corriendo en puerto 3000
- `singers-frontend` corriendo en puerto 80

### 4. Acceder a la aplicación

Abre tu navegador en:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000

### 5. Primer uso

1. En la pantalla de login, ingresa las credenciales:
   - **Usuario**: admin@admin.com
   - **Contraseña**: prueba123
2. Haz clic en "Iniciar Sesión"
3. ¡Listo! Ya puedes usar la aplicación

---

## 🛑 Detener la aplicación

```bash
docker-compose down
```

Para eliminar también los volúmenes:

```bash
docker-compose down -v
```

---

## 📊 Comandos Útiles

```bash
# Ver logs
docker-compose logs -f

# Ver logs solo del backend
docker-compose logs -f backend

# Ver logs solo del frontend
docker-compose logs -f frontend

# Reconstruir sin caché
docker-compose build --no-cache

# Reiniciar servicios
docker-compose restart
```

---

## 🐛 Solución de Problemas

### Puerto ya en uso

Si el puerto 80 o 3000 ya está en uso, edita `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "3001:3000" # Cambiar puerto externo

  frontend:
    ports:
      - "8080:80" # Cambiar puerto externo
```

### Docker no funciona

Verifica que Docker esté corriendo:

```bash
docker --version
docker-compose --version
```

### Reconstruir desde cero

```bash
docker-compose down -v
docker-compose up --build
```

---

**¡Aplicación lista para producción! 🎵**
