# ElRincondelCorte

Sistema de reservas online para peluquerías y barberías. Una plataforma donde los dueños de negocios pueden gestionar sus servicios y horarios, y los clientes pueden reservar citas fácilmente.

## 🚀 Características

### Para Clientes
- ✅ Registro y autenticación de usuarios
- ✅ Búsqueda de peluquerías/barberías cercanas
- ✅ Visualización de servicios y precios
- ✅ Reserva de citas en tiempo real
- ✅ Gestión de citas (ver, modificar, cancelar)
- ✅ Sistema de reseñas y calificaciones

### Para Dueños de Negocios
- ✅ Perfil de negocio completo
- ✅ Gestión de servicios y precios
- ✅ Calendario de disponibilidad
- ✅ Panel de administración de citas
- ✅ Gestión de horarios de trabajo
- ✅ Estadísticas y reportes

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React** con TypeScript
- **Tailwind CSS** para estilos
- **React Router** para navegación
- **Axios** para llamadas HTTP
- **React DatePicker** para selección de fechas
- **Lucide React** para iconos

### Backend
- **Node.js** con Express y TypeScript
- **MongoDB** con Mongoose
- **JWT** para autenticación
- **bcryptjs** para encriptación de contraseñas
- **CORS** configurado
- **express-validator** para validación de datos
- **Nodemailer** para envío de emails

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- MongoDB (local o MongoDB Atlas)
- Git

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Variables de Entorno
Crear archivo `.env` en la carpeta `backend/`:
```env
MONGODB_URI=mongodb://localhost:27017/elrincondelcorte
JWT_SECRET=tu_jwt_secret_muy_seguro_aqui
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## 🚀 Ejecutar el Proyecto

### Desarrollar Backend
```bash
cd backend
npm run dev
```

### Desarrollar Frontend
```bash
cd frontend
npm start
```

### Construir para Producción
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
```

## 📁 Estructura del Proyecto

```
ElRincondelCorte/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Lógica de negocio
│   │   ├── models/        # Modelos de MongoDB
│   │   ├── routes/        # Rutas de la API
│   │   ├── utils/         # Utilidades y middleware
│   │   └── index.ts       # Servidor principal
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas principales
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # Servicios API
│   │   └── utils/         # Utilidades
│   └── package.json
└── README.md
```

## 🌐 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/profile` - Obtener perfil del usuario

### Negocios
- `GET /api/business` - Listar negocios
- `GET /api/business/:id` - Obtener negocio específico
- `POST /api/business` - Crear negocio (requiere autenticación)
- `PUT /api/business/:id` - Actualizar negocio
- `DELETE /api/business/:id` - Eliminar negocio

### Servicios
- `GET /api/business/:id/services` - Obtener servicios de un negocio
- `POST /api/business/:id/services` - Agregar servicio
- `PUT /api/business/:id/services/:serviceId` - Actualizar servicio
- `DELETE /api/business/:id/services/:serviceId` - Eliminar servicio

### Citas
- `GET /api/appointments` - Obtener citas del usuario
- `POST /api/appointments` - Crear nueva cita
- `PUT /api/appointments/:id` - Actualizar cita
- `DELETE /api/appointments/:id` - Cancelar cita
- `GET /api/appointments/business/:businessId/available-slots` - Horarios disponibles

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Autores

- **A-Garcia0510** - *Desarrollo inicial* - [A-Garcia0510](https://github.com/A-Garcia0510)

## 🙏 Agradecimientos

- A todos los que contribuyan al proyecto
- Inspirado en las necesidades reales de pequeños negocios locales