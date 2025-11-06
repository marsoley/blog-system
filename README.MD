# 📝 Blog System - Sistema de Publicaciones

Sistema completo de blog desarrollado con Node.js, Express, PostgreSQL y Bootstrap, completamente dockerizado con pipeline CI/CD.

## 🚀 Tecnologías

- **Backend**: Node.js + Express
- **Base de Datos**: PostgreSQL
- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript
- **Contenedores**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Servidor Web**: Nginx (para frontend)

## 📁 Estructura del Proyecto

```
blog-system/
├── backend/                 # API REST con Node.js
│   ├── src/
│   │   ├── config/         # Configuración de BD
│   │   ├── models/         # Modelos de datos
│   │   ├── routes/         # Rutas de la API
│   │   └── controllers/    # Lógica de negocio
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Interfaz web
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── Dockerfile
│   └── nginx.conf
├── database/               # Scripts SQL
│   └── init.sql
├── .github/workflows/      # Pipeline CI/CD
└── docker-compose.yml      # Orquestación de servicios
```

## 🛠️ Instalación y Configuración

### Prerequisitos

- Docker Desktop instalado
- Docker Compose v2.0+
- Git
- (Opcional) Node.js 18+ y PostgreSQL para desarrollo local sin Docker

### 1️⃣ Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd blog-system
```

### 2️⃣ Configurar variables de entorno

```bash
cd backend
cp .env.example .env
# Editar .env si es necesario (las variables por defecto funcionan con Docker)
```

### 3️⃣ Levantar el proyecto con Docker

```bash
# Desde la raíz del proyecto
docker-compose up -d
```

Este comando:
- ✅ Crea la base de datos PostgreSQL
- ✅ Ejecuta las migraciones iniciales
- ✅ Levanta la API en el puerto 3000
- ✅ Levanta el frontend en el puerto 8080

### 4️⃣ Verificar que todo funciona

```bash
# Ver logs de los contenedores
docker-compose logs -f

# Verificar que los servicios están corriendo
docker-compose ps
```

## 🌐 Acceso a la aplicación

Una vez levantado el proyecto:

- **Frontend**: http://localhost:8080
- **API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health
- **PostgreSQL**: localhost:5432

### Credenciales de la base de datos (desarrollo)

- **Host**: localhost
- **Puerto**: 5432
- **Usuario**: bloguser
- **Contraseña**: blogpass
- **Base de datos**: blogdb

## 📚 API Endpoints

### Posts

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/posts` | Obtener todos los posts |
| GET | `/api/posts/:id` | Obtener un post específico |
| GET | `/api/posts/search?q=term` | Buscar posts |
| POST | `/api/posts` | Crear un nuevo post |
| PUT | `/api/posts/:id` | Actualizar un post |
| DELETE | `/api/posts/:id` | Eliminar un post |

### Ejemplo de petición POST

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi primer post",
    "content": "Este es el contenido del post",
    "author": "Juan Pérez"
  }'
```

## 🔧 Desarrollo Local (sin Docker)

### Backend

```bash
cd backend
npm install
npm run dev  # Usa nodemon para hot-reload
```

### Frontend

Simplemente abre `frontend/index.html` en tu navegador o usa un servidor local:

```bash
cd frontend
python -m http.server 8080
# O con Node.js
npx http-server -p 8080
```

## 🐳 Comandos Docker Útiles

```bash
# Levantar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f
docker-compose logs -f api  # Solo logs del backend

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (limpieza completa)
docker-compose down -v

# Reconstruir imágenes
docker-compose build
docker-compose up -d --build

# Acceder al contenedor del backend
docker exec -it blog-api sh

# Acceder a PostgreSQL
docker exec -it blog-db psql -U bloguser -d blogdb
```

## 🚀 Deploy en Producción

### Opción 1: Servidor con Docker

1. **Instalar Docker en el servidor**
2. **Clonar el repositorio**
3. **Configurar variables de entorno de producción**
4. **Levantar con Docker Compose**

```bash
# En el servidor
git clone <repo-url>
cd blog-system
docker-compose up -d
```

### Opción 2: Con CI/CD (GitHub Actions)

El proyecto incluye un pipeline de CI/CD que:
- ✅ Ejecuta tests automáticamente
- ✅ Construye imágenes Docker
- ✅ Las sube a Docker Hub
- ✅ Despliega automáticamente en cada push a `main`

#### Configurar Secrets en GitHub:

1. Ve a tu repositorio → Settings → Secrets and variables → Actions
2. Agrega los siguientes secrets:

```
DOCKER_USERNAME=tu-usuario-dockerhub
DOCKER_PASSWORD=tu-password-dockerhub
SSH_HOST=ip-de-tu-servidor
SSH_USERNAME=usuario-ssh
SSH_PRIVATE_KEY=tu-clave-privada-ssh
SSH_PORT=22
```

### Opción 3: Servicios Cloud

#### Deploy en AWS ECS/Fargate

```bash
# Instalar AWS CLI y configurar credenciales
aws configure

# Push de imágenes a ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

docker tag blog-api:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/blog-api:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/blog-api:latest
```

## 🧪 Testing

```bash
cd backend
npm test
```

## 📊 Monitoreo y Logs

### Ver logs en tiempo real

```bash
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f api

# Solo base de datos
docker-compose logs -f db
```

### Inspeccionar base de datos

```bash
# Conectar a PostgreSQL
docker exec -it blog-db psql -U bloguser -d blogdb

# Comandos útiles en psql
\dt              # Listar tablas
\d posts         # Describir tabla posts
SELECT * FROM posts;  # Ver todos los posts
\q              # Salir
```

## 🔒 Seguridad

### Recomendaciones para producción:

1. **Cambiar credenciales por defecto** en `.env`
2. **Usar HTTPS** con certificados SSL (Let's Encrypt)
3. **Configurar CORS** apropiadamente en el backend
4. **Limitar rate limiting** para prevenir ataques
5. **Usar variables de entorno** para datos sensibles
6. **Mantener dependencias actualizadas**

```bash
# Actualizar dependencias
cd backend
npm update
npm audit fix
```

## 🐛 Troubleshooting

### El backend no se conecta a la base de datos

```bash
# Verificar que la base de datos esté corriendo
docker-compose ps

# Ver logs de la base de datos
docker-compose logs db

# Reiniciar servicios
docker-compose restart
```

### Error de puertos ya en uso

```bash
# Verificar qué está usando el puerto
sudo lsof -i :3000
sudo lsof -i :8080
sudo lsof -i :5432

# Cambiar los puertos en docker-compose.yml
```

### Limpiar todo y empezar de cero

```bash
# Detener y eliminar todo
docker-compose down -v
docker system prune -a

# Volver a levantar
docker-compose up -d --build
```

## 📝 To-Do / Mejoras Futuras

- [ ] Agregar autenticación de usuarios (JWT)
- [ ] Implementar sistema de categorías
- [ ] Añadir paginación en la API
- [ ] Subir imágenes para posts
- [ ] Sistema de comentarios
- [ ] Tests unitarios e integración
- [ ] Documentación con Swagger/OpenAPI
- [ ] Implementar caché con Redis

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👤 Autor

Desarrollado por [Tu Nombre]

## 📞 Soporte

Si tienes problemas o preguntas:
- Abre un issue en GitHub
- Contacta al equipo de desarrollo

---

⭐️ Si este proyecto te fue útil, considera darle una estrella en GitHub!