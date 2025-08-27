# 🛣️ Mapa de rutas Backend (API RESTful) - Panel Administrativo Empresarial

> **Comentarios:**  
> - Este mapa describe las rutas principales de la API para el panel administrativo empresarial (PyMEs).  
> - Basado en el modelo relacional y entidades del ERD proporcionado.
> - Roles soportados: `ADMIN`, `MANAGER`, `SELLER`, `EMPLOYEE` (usuarios autenticados), y `guest` (no autenticado).
> - Autenticación JWT, validación de permisos por módulos, multi-tenancy por empresa y auditoría completa.

---

## Rutas públicas (sin autenticación)

| Método | Ruta                             | Descripción                                      | Roles       |
|--------|----------------------------------|--------------------------------------------------|-------------|
| GET    | /api/health                      | Estado del sistema y servicios                   | Todos       |
| POST   | /api/auth/register               | Registro de nueva empresa y usuario admin        | Todos       |
| POST   | /api/auth/login                  | Login y obtención de token JWT                   | Todos       |
| POST   | /api/auth/password-reset         | Solicitar recuperación de contraseña             | Todos       |
| POST   | /api/auth/password-reset/confirm | Confirmar recuperación de contraseña             | Todos       |
| GET    | /api/industries                  | Listar rubros/industrias disponibles             | Todos       |
| GET    | /api/demo                        | Acceso a datos de demostración                   | Todos       |

---

## Rutas de autenticación y usuario

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| POST   | /api/auth/logout                 | Logout (invalidar sesión/token)                  | Usuarios          |
| POST   | /api/auth/refresh                | Refrescar token JWT                              | Usuarios          |
| GET    | /api/auth/me                     | Obtener datos del usuario autenticado           | Usuarios          |
| PUT    | /api/auth/profile                | Editar perfil del usuario                        | Usuarios          |
| PUT    | /api/auth/change-password        | Cambiar contraseña                               | Usuarios          |
| POST   | /api/auth/verify-email           | Verificar email con token                        | Todos             |
| GET    | /api/dashboard                   | Dashboard principal del usuario                  | Usuarios          |
| GET    | /api/notifications               | Listar notificaciones del usuario               | Usuarios          |
| PUT    | /api/notifications/:id/read      | Marcar notificación como leída                   | Usuarios          |

---

## Rutas de gestión de empresa

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/company                     | Ver información de la empresa                    | Usuarios          |
| PUT    | /api/company                     | Actualizar información de la empresa             | ADMIN, MANAGER    |
| GET    | /api/company/settings            | Ver configuraciones de la empresa                | ADMIN, MANAGER    |
| PUT    | /api/company/settings            | Actualizar configuraciones                       | ADMIN             |
| POST   | /api/company/logo                | Subir logo de la empresa                         | ADMIN, MANAGER    |
| GET    | /api/company/modules             | Listar módulos activos                           | Usuarios          |
| PUT    | /api/company/modules/:module     | Activar/desactivar módulo                        | ADMIN             |

---

## Rutas de gestión de usuarios y roles

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/users                       | Listar usuarios de la empresa                    | ADMIN, MANAGER    |
| POST   | /api/users                       | Crear nuevo usuario                              | ADMIN, MANAGER    |
| GET    | /api/users/:id                   | Ver detalle de usuario                           | ADMIN, MANAGER    |
| PUT    | /api/users/:id                   | Editar usuario                                   | ADMIN, MANAGER    |
| DELETE | /api/users/:id                   | Eliminar usuario                                 | ADMIN             |
| PUT    | /api/users/:id/status            | Cambiar estado del usuario                       | ADMIN, MANAGER    |
| PUT    | /api/users/:id/role              | Cambiar rol del usuario                          | ADMIN             |
| GET    | /api/roles                       | Listar roles de la empresa                       | ADMIN, MANAGER    |
| POST   | /api/roles                       | Crear nuevo rol                                  | ADMIN             |
| GET    | /api/roles/:id                   | Ver detalle del rol                              | ADMIN, MANAGER    |
| PUT    | /api/roles/:id                   | Editar rol                                       | ADMIN             |
| DELETE | /api/roles/:id                   | Eliminar rol                                     | ADMIN             |
| GET    | /api/permissions                 | Listar permisos disponibles                      | ADMIN             |

---

## Rutas de gestión de productos

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/products                    | Listar productos con filtros y paginación       | Usuarios          |
| POST   | /api/products                    | Crear nuevo producto                             | ADMIN, MANAGER    |
| GET    | /api/products/:id                | Ver detalle del producto                         | Usuarios          |
| PUT    | /api/products/:id                | Editar producto                                  | ADMIN, MANAGER    |
| DELETE | /api/products/:id                | Eliminar producto                                | ADMIN, MANAGER    |
| PUT    | /api/products/:id/status         | Activar/desactivar producto                      | ADMIN, MANAGER    |
| POST   | /api/products/:id/images         | Subir imágenes del producto                      | ADMIN, MANAGER    |
| DELETE | /api/products/:id/images/:imageId| Eliminar imagen del producto                     | ADMIN, MANAGER    |
| PUT    | /api/products/:id/price          | Actualizar precios del producto                  | ADMIN, MANAGER    |
| GET    | /api/products/search             | Búsqueda de productos por término                | Usuarios          |
| GET    | /api/products/barcode/:code      | Buscar producto por código de barras             | Usuarios          |
| POST   | /api/products/import             | Importar productos desde Excel/CSV               | ADMIN, MANAGER    |
| GET    | /api/products/export             | Exportar catálogo de productos                   | ADMIN, MANAGER    |

---

## Rutas de gestión de categorías

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/categories                  | Listar categorías de productos                   | Usuarios          |
| POST   | /api/categories                  | Crear nueva categoría                            | ADMIN, MANAGER    |
| GET    | /api/categories/:id              | Ver detalle de la categoría                      | Usuarios          |
| PUT    | /api/categories/:id              | Editar categoría                                 | ADMIN, MANAGER    |
| DELETE | /api/categories/:id              | Eliminar categoría                               | ADMIN, MANAGER    |
| PUT    | /api/categories/:id/move         | Mover categoría a otro padre                     | ADMIN, MANAGER    |
| GET    | /api/categories/:id/products     | Listar productos de la categoría                 | Usuarios          |

---

## Rutas de gestión de inventario

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/inventory                   | Ver inventario con filtros                       | Usuarios          |
| GET    | /api/inventory/:productId        | Ver stock específico del producto                | Usuarios          |
| PUT    | /api/inventory/:productId        | Ajustar stock del producto                       | ADMIN, MANAGER    |
| POST   | /api/inventory/movements         | Registrar movimiento de inventario               | ADMIN, MANAGER    |
| GET    | /api/inventory/movements         | Listar movimientos de inventario                 | Usuarios          |
| GET    | /api/inventory/movements/:id     | Ver detalle del movimiento                       | Usuarios          |
| POST   | /api/inventory/transfer          | Transferir stock entre almacenes                 | ADMIN, MANAGER    |
| GET    | /api/inventory/low-stock         | Productos con stock bajo                         | Usuarios          |
| GET    | /api/inventory/valuation         | Valorización del inventario                      | ADMIN, MANAGER    |
| POST   | /api/inventory/count             | Iniciar conteo físico                            | ADMIN, MANAGER    |
| PUT    | /api/inventory/count/:id         | Actualizar conteo físico                         | ADMIN, MANAGER    |

---

## Rutas de gestión de almacenes

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/warehouses                  | Listar almacenes de la empresa                   | Usuarios          |
| POST   | /api/warehouses                  | Crear nuevo almacén                              | ADMIN, MANAGER    |
| GET    | /api/warehouses/:id              | Ver detalle del almacén                          | Usuarios          |
| PUT    | /api/warehouses/:id              | Editar almacén                                   | ADMIN, MANAGER    |
| DELETE | /api/warehouses/:id              | Eliminar almacén                                 | ADMIN             |
| GET    | /api/warehouses/:id/inventory    | Ver inventario del almacén                       | Usuarios          |
| PUT    | /api/warehouses/:id/main         | Establecer como almacén principal                | ADMIN, MANAGER    |

---

## Rutas de gestión de clientes

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/customers                   | Listar clientes con filtros                     | Usuarios          |
| POST   | /api/customers                   | Crear nuevo cliente                              | ADMIN, MANAGER, SELLER |
| GET    | /api/customers/:id               | Ver detalle del cliente                          | Usuarios          |
| PUT    | /api/customers/:id               | Editar cliente                                   | ADMIN, MANAGER, SELLER |
| DELETE | /api/customers/:id               | Eliminar cliente                                 | ADMIN, MANAGER    |
| PUT    | /api/customers/:id/status        | Cambiar estado del cliente                       | ADMIN, MANAGER    |
| GET    | /api/customers/:id/sales         | Ver ventas del cliente                           | Usuarios          |
| GET    | /api/customers/:id/payments      | Ver pagos del cliente                            | Usuarios          |
| GET    | /api/customers/:id/balance       | Ver saldo pendiente del cliente                  | Usuarios          |
| POST   | /api/customers/:id/contacts      | Añadir contacto al cliente                       | ADMIN, MANAGER, SELLER |
| PUT    | /api/customers/:id/contacts/:contactId | Editar contacto del cliente              | ADMIN, MANAGER, SELLER |
| DELETE | /api/customers/:id/contacts/:contactId | Eliminar contacto del cliente           | ADMIN, MANAGER, SELLER |
| GET    | /api/customers/search            | Búsqueda de clientes                             | Usuarios          |
| POST   | /api/customers/import            | Importar clientes desde Excel/CSV                | ADMIN, MANAGER    |
| GET    | /api/customers/export            | Exportar base de clientes                        | ADMIN, MANAGER    |

---

## Rutas de gestión de ventas

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/sales                       | Listar ventas con filtros                       | Usuarios          |
| POST   | /api/sales                       | Crear nueva venta                                | ADMIN, MANAGER, SELLER |
| GET    | /api/sales/:id                   | Ver detalle de la venta                          | Usuarios          |
| PUT    | /api/sales/:id                   | Editar venta (solo en estado DRAFT)             | ADMIN, MANAGER, SELLER |
| DELETE | /api/sales/:id                   | Eliminar venta (solo en estado DRAFT)           | ADMIN, MANAGER    |
| PUT    | /api/sales/:id/confirm           | Confirmar venta                                  | ADMIN, MANAGER, SELLER |
| PUT    | /api/sales/:id/cancel            | Cancelar venta                                   | ADMIN, MANAGER    |
| PUT    | /api/sales/:id/paid              | Marcar venta como pagada                         | ADMIN, MANAGER, SELLER |
| POST   | /api/sales/:id/items             | Añadir item a la venta                           | ADMIN, MANAGER, SELLER |
| PUT    | /api/sales/:id/items/:itemId     | Editar item de la venta                          | ADMIN, MANAGER, SELLER |
| DELETE | /api/sales/:id/items/:itemId     | Eliminar item de la venta                        | ADMIN, MANAGER, SELLER |
| GET    | /api/sales/:id/invoice           | Generar factura de la venta                      | Usuarios          |
| GET    | /api/sales/:id/receipt           | Generar recibo de la venta                       | Usuarios          |
| GET    | /api/sales/pending               | Ventas pendientes de pago                        | Usuarios          |
| GET    | /api/sales/today                 | Ventas del día                                   | Usuarios          |
| POST   | /api/sales/quote                 | Crear cotización                                 | ADMIN, MANAGER, SELLER |
| PUT    | /api/sales/quote/:id/convert     | Convertir cotización en venta                    | ADMIN, MANAGER, SELLER |

---

## Rutas de gestión de pagos

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/payments                    | Listar pagos con filtros                        | Usuarios          |
| POST   | /api/payments                    | Registrar nuevo pago                             | ADMIN, MANAGER, SELLER |
| GET    | /api/payments/:id                | Ver detalle del pago                             | Usuarios          |
| PUT    | /api/payments/:id                | Editar pago                                      | ADMIN, MANAGER    |
| DELETE | /api/payments/:id                | Eliminar pago                                    | ADMIN             |
| GET    | /api/payments/:id/receipt        | Generar recibo del pago                          | Usuarios          |
| GET    | /api/payments/pending            | Pagos pendientes de aplicar                      | Usuarios          |
| POST   | /api/payments/:id/allocate       | Asignar pago a ventas específicas                | ADMIN, MANAGER, SELLER |

---

## Rutas de gestión de proveedores

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/suppliers                   | Listar proveedores                               | Usuarios          |
| POST   | /api/suppliers                   | Crear nuevo proveedor                            | ADMIN, MANAGER    |
| GET    | /api/suppliers/:id               | Ver detalle del proveedor                        | Usuarios          |
| PUT    | /api/suppliers/:id               | Editar proveedor                                 | ADMIN, MANAGER    |
| DELETE | /api/suppliers/:id               | Eliminar proveedor                               | ADMIN, MANAGER    |
| PUT    | /api/suppliers/:id/status        | Cambiar estado del proveedor                     | ADMIN, MANAGER    |
| GET    | /api/suppliers/:id/purchases     | Ver compras del proveedor                        | Usuarios          |
| GET    | /api/suppliers/:id/balance       | Ver saldo pendiente con proveedor                | Usuarios          |
| GET    | /api/suppliers/search            | Búsqueda de proveedores                          | Usuarios          |

---

## Rutas de gestión de compras

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/purchases                   | Listar compras con filtros                      | Usuarios          |
| POST   | /api/purchases                   | Crear nueva compra/orden                         | ADMIN, MANAGER    |
| GET    | /api/purchases/:id               | Ver detalle de la compra                         | Usuarios          |
| PUT    | /api/purchases/:id               | Editar compra                                    | ADMIN, MANAGER    |
| DELETE | /api/purchases/:id               | Eliminar compra                                  | ADMIN, MANAGER    |
| PUT    | /api/purchases/:id/confirm       | Confirmar orden de compra                        | ADMIN, MANAGER    |
| PUT    | /api/purchases/:id/receive       | Recibir mercancía                                | ADMIN, MANAGER    |
| PUT    | /api/purchases/:id/cancel        | Cancelar compra                                  | ADMIN, MANAGER    |
| POST   | /api/purchases/:id/items         | Añadir item a la compra                          | ADMIN, MANAGER    |
| PUT    | /api/purchases/:id/items/:itemId | Editar item de la compra                         | ADMIN, MANAGER    |
| DELETE | /api/purchases/:id/items/:itemId | Eliminar item de la compra                       | ADMIN, MANAGER    |
| GET    | /api/purchases/:id/po            | Generar orden de compra                          | Usuarios          |
| GET    | /api/purchases/pending           | Compras pendientes de recibir                    | Usuarios          |

---

## Rutas de reportes y analytics

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/reports                     | Listar reportes disponibles                     | Usuarios          |
| POST   | /api/reports/generate            | Generar reporte personalizado                    | Usuarios          |
| GET    | /api/reports/:id                 | Ver reporte generado                             | Usuarios          |
| DELETE | /api/reports/:id                 | Eliminar reporte                                 | Usuarios          |
| GET    | /api/reports/:id/download        | Descargar reporte (PDF/Excel)                    | Usuarios          |
| GET    | /api/reports/sales               | Reporte de ventas                                | Usuarios          |
| GET    | /api/reports/inventory           | Reporte de inventario                            | Usuarios          |
| GET    | /api/reports/customers           | Reporte de clientes                              | Usuarios          |
| GET    | /api/reports/financial           | Reporte financiero                               | ADMIN, MANAGER    |
| GET    | /api/reports/profit-loss         | Reporte de pérdidas y ganancias                  | ADMIN, MANAGER    |
| GET    | /api/analytics/dashboard         | Métricas del dashboard                           | Usuarios          |
| GET    | /api/analytics/sales-trends      | Tendencias de ventas                             | Usuarios          |
| GET    | /api/analytics/top-products      | Productos más vendidos                           | Usuarios          |
| GET    | /api/analytics/top-customers     | Mejores clientes                                 | Usuarios          |
| POST   | /api/analytics/custom            | Análisis personalizado                           | ADMIN, MANAGER    |

---

## Rutas de auditoría y logs

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| GET    | /api/audit/logs                  | Ver logs de auditoría                            | ADMIN, MANAGER    |
| GET    | /api/audit/logs/:id              | Ver detalle de log específico                    | ADMIN, MANAGER    |
| GET    | /api/audit/user/:userId          | Ver actividad de usuario específico              | ADMIN, MANAGER    |
| GET    | /api/audit/resource/:type/:id    | Ver cambios de recurso específico                | ADMIN, MANAGER    |
| POST   | /api/audit/events/track          | Registrar evento personalizado                   | Sistema           |
| GET    | /api/audit/compliance            | Reporte de cumplimiento                          | ADMIN             |

---

## Rutas de exportación e importación

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| POST   | /api/import/products             | Importar productos desde archivo                 | ADMIN, MANAGER    |
| POST   | /api/import/customers            | Importar clientes desde archivo                  | ADMIN, MANAGER    |
| POST   | /api/import/inventory            | Importar stock inicial                           | ADMIN, MANAGER    |
| GET    | /api/export/products             | Exportar catálogo de productos                   | ADMIN, MANAGER    |
| GET    | /api/export/customers            | Exportar base de clientes                        | ADMIN, MANAGER    |
| GET    | /api/export/sales                | Exportar historial de ventas                     | ADMIN, MANAGER    |
| GET    | /api/export/inventory            | Exportar inventario actual                       | ADMIN, MANAGER    |
| GET    | /api/templates/import            | Descargar plantillas de importación              | ADMIN, MANAGER    |

---

## Rutas de archivos multimedia

| Método | Ruta                             | Descripción                                      | Roles             |
|--------|----------------------------------|--------------------------------------------------|-------------------|
| POST   | /api/media/upload                | Subir archivo (imagen, documento)               | Usuarios          |
| GET    | /api/media/:id                   | Descargar/ver archivo                            | Usuarios          |
| DELETE | /api/media/:id                   | Eliminar archivo                                 | ADMIN, MANAGER    |
| GET    | /api/media/gallery               | Galería de archivos de la empresa                | Usuarios          |

---

## Notas de seguridad y buenas prácticas

- **Multi-tenancy:** Aislamiento completo de datos por empresa (company_id).
- **Autenticación JWT:** Refresh tokens, expiración configurable, blacklist de tokens.
- **Autorización granular:** Control por módulos, acciones y recursos específicos.
- **Rate limiting:** Protección contra abuso en endpoints críticos.
- **Validación:** Sanitización de datos, validación de esquemas, reglas de negocio.
- **Auditoría:** Logging automático de todas las operaciones críticas.
- **Concurrencia:** Manejo de conflictos en inventario y ventas simultáneas.
- **Backup:** Estrategia de respaldo automático y recuperación.
- **Performance:** Índices optimizados, paginación, caché en consultas frecuentes.
- **Compliance:** Cumplimiento de normativas fiscales y contables locales.

---