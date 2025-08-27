# 📋 Casos de Uso - Panel Administrativo Empresarial

> **Comentarios:**  
> - Estos casos de uso cubren todas las funcionalidades principales del panel administrativo para PyMEs.
> - Se especifican los actores, escenarios principales y alternativos, y restricciones de seguridad.
> - Roles: `ADMIN`, `MANAGER`, `SELLER`, `EMPLOYEE` (usuarios autenticados), `Visitante` (no autenticado).
> - Incluye validaciones, multi-tenancy, auditoría y flujos de negocio específicos.

---

## Caso de Uso: Registro de Nueva Empresa y Usuario Administrador

**Actor Principal:** Visitante  
**Escenario Principal:**  
1. El visitante accede a la página de registro de empresa.
2. Completa información de la empresa (nombre, razón social, RUT/CUIT, rubro, contacto).
3. Crea la cuenta del usuario administrador (nombre, email, contraseña).
4. Acepta términos y condiciones, selecciona plan inicial.
5. El sistema valida la información y crea la empresa con configuración inicial.
6. Se envía email de verificación al administrador.
7. Al verificar, se activa la empresa y se otorga acceso completo.

**Escenarios Alternativos:**  
- Si el RUT/email ya existe, se informa al usuario.
- Si falla la verificación, puede solicitar reenvío del email.
- Puede registrarse con plan gratuito o de prueba por 30 días.

**Restricciones:**  
- Validación de RUT/CUIT según país y formato.
- Un email solo puede estar asociado a una empresa.
- Configuración automática según el rubro seleccionado.

---

## Caso de Uso: Autenticación y Control de Acceso por Roles

**Actor Principal:** Usuario  
**Escenario Principal:**  
1. El usuario ingresa email y contraseña en el formulario de login.
2. El sistema valida las credenciales y verifica el estado de la cuenta.
3. Se genera token JWT con información de empresa, rol y permisos.
4. El usuario es redirigido al dashboard según su rol y permisos.
5. El sistema registra la sesión y trackea la actividad.

**Escenarios Alternativos:**  
- Si las credenciales son incorrectas, se muestra error sin revelar qué campo falló.
- Si la cuenta está suspendida, se informa el motivo y contacto.
- Si es el primer login, se solicita cambio de contraseña.
- Opción de "Recordar sesión" para extender duración del token.

**Restricciones:**  
- Rate limiting para prevenir ataques de fuerza bruta.
- Logs de auditoría para todos los intentos de login.
- Verificación de IP y dispositivo para detectar accesos sospechosos.

---

## Caso de Uso: Gestión de Productos y Catálogo

**Actor Principal:** ADMIN o MANAGER  
**Escenario Principal:**  
1. El usuario accede al módulo de productos desde el menú principal.
2. Ve el listado actual con opciones de filtro, búsqueda y paginación.
3. Selecciona "Crear producto" y completa el formulario detallado.
4. Configura precios, categoría, control de inventario y especificaciones.
5. Sube imágenes del producto y establece la principal.
6. Guarda el producto que queda activo inmediatamente.
7. Opcionalmente genera código de barras automático.

**Escenarios Alternativos:**  
- Puede importar productos masivamente desde Excel/CSV.
- Puede duplicar producto existente para agilizar creación.
- Puede crear producto sin imagen y agregarla posteriormente.
- Puede marcar como inactivo sin eliminar del historial.

**Restricciones:**  
- SKU debe ser único dentro de la empresa.
- Validación de formatos de imagen y tamaños máximos.
- Solo ADMIN/MANAGER pueden crear/editar productos críticos.
- Auditoría de cambios de precios para control fiscal.

---

## Caso de Uso: Control de Inventario y Movimientos de Stock

**Actor Principal:** ADMIN, MANAGER o EMPLOYEE  
**Escenario Principal:**  
1. El usuario accede al módulo de inventario y selecciona un producto.
2. Ve el stock actual, ubicaciones, movimientos recientes y alertas.
3. Puede registrar entrada de mercancía (compra, ajuste, devolución).
4. Especifica cantidad, costo unitario, almacén y motivo del movimiento.
5. El sistema actualiza automáticamente el stock y costo promedio.
6. Se genera comprobante del movimiento para auditoría.
7. Si el stock queda bajo el mínimo, se activa alerta automática.

**Escenarios Alternativos:**  
- Transferencia de stock entre almacenes con doble validación.
- Ajuste de inventario por diferencias en conteo físico.
- Reserva de stock para ventas pendientes de entrega.
- Bloqueo de stock por productos dañados o vencidos.

**Restricciones:**  
- No permite stock negativo salvo configuración específica.
- Todos los movimientos requieren autorización según monto.
- Registro obligatorio de responsable del movimiento.
- Integración con sistema contable para valorización.

---

## Caso de Uso: Registro y Gestión de Clientes

**Actor Principal:** ADMIN, MANAGER o SELLER  
**Escenario Principal:**  
1. El usuario accede al módulo de clientes y selecciona "Nuevo cliente".
2. Completa información básica (tipo persona/empresa, datos fiscales, contacto).
3. Establece límite de crédito, condiciones de pago y referencias.
4. Añade contactos adicionales si es empresa (compras, finanzas, etc.).
5. Configura descuentos especiales o precios preferenciales.
6. Guarda el cliente que queda disponible para ventas inmediatamente.

**Escenarios Alternativos:**  
- Puede importar base de clientes desde archivo externo.
- Puede convertir lead o prospecto en cliente formal.
- Puede fusionar clientes duplicados manteniendo historial.
- Puede bloquear cliente por mora sin eliminar datos.

**Restricciones:**  
- Validación de RUT/CUIT para clientes empresariales.
- Un mismo RUT no puede duplicarse en la base.
- Cambios en límite de crédito requieren aprobación especial.
- Historial de ventas y pagos es inmutable para auditoría.

---

## Caso de Uso: Proceso de Venta Completo

**Actor Principal:** ADMIN, MANAGER o SELLER  
**Escenario Principal:**  
1. El usuario inicia nueva venta seleccionando o creando cliente.
2. Añade productos usando búsqueda, scanner o catálogo visual.
3. Ajusta cantidades, aplica descuentos y verifica disponibilidad de stock.
4. El sistema calcula automáticamente impuestos según configuración fiscal.
5. Selecciona método de pago (efectivo, tarjeta, crédito, combinado).
6. Confirma la venta que actualiza inventario y cuentas por cobrar.
7. Genera e imprime factura, boleta o comprobante según normativa.

**Escenarios Alternativos:**  
- Puede crear cotización que posteriormente se convierte en venta.
- Puede apartar mercancía (reservar) sin confirmar venta.
- Puede procesar devolución parcial o total con nota de crédito.
- Puede dividir venta en múltiples pagos o cuotas.

**Restricciones:**  
- Verificación de stock disponible antes de confirmar.
- Validación de límite de crédito del cliente.
- Numeración fiscal consecutiva y obligatoria.
- No se puede modificar venta confirmada, solo anular.

---

## Caso de Uso: Gestión de Pagos y Cuentas por Cobrar

**Actor Principal:** ADMIN, MANAGER o SELLER  
**Escenario Principal:**  
1. El usuario accede al módulo de pagos o cuentas por cobrar.
2. Ve listado de ventas pendientes de pago con montos y vencimientos.
3. Selecciona cliente o venta específica para registrar pago.
4. Especifica monto, método de pago, referencia y fecha.
5. El sistema aplica el pago a las ventas según antigüedad (FIFO).
6. Actualiza saldo del cliente y marca ventas como pagadas.
7. Genera recibo de pago para entrega al cliente.

**Escenarios Alternativos:**  
- Pago parcial que se aplica proporcionalmente a múltiples ventas.
- Pago en exceso que genera saldo a favor del cliente.
- Aplicación manual de pago a ventas específicas.
- Registro de pago con cheque diferido o a fecha.

**Restricciones:**  
- No permite eliminar pagos, solo anular con justificación.
- Conciliación automática con extractos bancarios.
- Alertas de cobranza para ventas vencidas.
- Reportes de antigüedad de saldos para gestión.

---

## Caso de Uso: Gestión de Compras y Proveedores

**Actor Principal:** ADMIN o MANAGER  
**Escenario Principal:**  
1. El usuario accede al módulo de compras y selecciona "Nueva orden".
2. Selecciona proveedor o crea uno nuevo con datos fiscales completos.
3. Añade productos con cantidades y precios negociados.
4. Especifica condiciones de pago, entrega y términos especiales.
5. Genera orden de compra formal para envío al proveedor.
6. Al recibir mercancía, confirma recepción y actualiza inventario.
7. Registra factura del proveedor y programa pago según términos.

**Escenarios Alternativos:**  
- Puede crear orden desde lista de productos con stock bajo.
- Puede recibir parcialmente y mantener pendiente el resto.
- Puede devolver mercancía defectuosa con nota de débito.
- Puede convertir cotización de proveedor en orden formal.

**Restricciones:**  
- Aprobación obligatoria para compras sobre cierto monto.
- Verificación de presupuesto disponible antes de confirmar.
- Registro de tres cotizaciones para compras importantes.
- Control de calidad obligatorio en recepción de mercancía.

---

## Caso de Uso: Generación de Reportes Empresariales

**Actor Principal:** ADMIN, MANAGER o autorizado  
**Escenario Principal:**  
1. El usuario accede al módulo de reportes y selecciona tipo deseado.
2. Configura parámetros como fechas, productos, clientes o vendedores.
3. Selecciona formato de salida (pantalla, PDF, Excel) y opciones de diseño.
4. El sistema procesa la consulta y genera el reporte solicitado.
5. Puede guardar configuración como reporte favorito para uso recurrente.
6. Programa envío automático por email según periodicidad definida.

**Escenarios Alternativos:**  
- Puede crear reporte personalizado con campos específicos.
- Puede comparar períodos (mes actual vs anterior, año vs año).
- Puede segmentar por categorías, sucursales o canales de venta.
- Puede exportar datos para análisis en herramientas externas.

**Restricciones:**  
- Acceso a reportes según rol y permisos asignados.
- Algunos reportes financieros solo para ADMIN/MANAGER.
- Marca de agua con datos de la empresa en reportes impresos.
- Log de todos los reportes generados para auditoría.

---

## Caso de Uso: Gestión de Usuarios y Permisos Empresariales

**Actor Principal:** ADMIN  
**Escenario Principal:**  
1. El administrador accede al módulo de usuarios de la empresa.
2. Ve listado actual con roles, estados y última actividad.
3. Crea nuevo usuario asignando rol predefinido o personalizado.
4. Configura permisos específicos por módulo y acción.
5. Define restricciones como horarios, IP permitidas o montos máximos.
6. Envía credenciales por email con instrucciones de primer acceso.
7. Programa revisión periódica de permisos y accesos.

**Escenarios Alternativos:**  
- Puede suspender temporalmente usuario sin eliminar datos.
- Puede transferir responsabilidades de un usuario a otro.
- Puede crear roles personalizados para necesidades específicas.
- Puede configurar aprobaciones en cadena para ciertas operaciones.

**Restricciones:**  
- No puede eliminar su propia cuenta de administrador.
- Cambios críticos requieren confirmación adicional.
- Auditoría completa de cambios en permisos.
- Notificación automática de cambios a usuarios afectados.

---

## Caso de Uso: Punto de Venta (POS) Simplificado

**Actor Principal:** SELLER o autorizado  
**Escenario Principal:**  
1. El vendedor accede al módulo POS desde tablet o computadora.
2. Interface simplificada muestra productos frecuentes y scanner.
3. Añade productos escaneando códigos o seleccionando de grilla visual.
4. Sistema muestra precio, stock disponible y aplica promociones automáticas.
5. Cliente selecciona método de pago y se procesa la transacción.
6. Se imprime ticket/factura inmediatamente y se actualiza inventario.
7. Puede procesar siguiente venta sin cambiar de pantalla.

**Escenarios Alternativos:**  
- Puede trabajar offline y sincronizar cuando hay conexión.
- Puede aplicar descuentos especiales con autorización superior.
- Puede procesar devoluciones inmediatas con validación.
- Puede configurar productos favoritos para acceso rápido.

**Restricciones:**  
- Validación de turno y caja asignada antes de vender.
- Límites de descuento según perfil del vendedor.
- Cierre de caja obligatorio al final del turno.
- Respaldo automático de transacciones en tiempo real.

---

## Caso de Uso: Análisis de Datos y Business Intelligence

**Actor Principal:** ADMIN o MANAGER  
**Escenario Principal:**  
1. El usuario accede al dashboard analítico personalizado.
2. Ve KPIs principales como ventas, márgenes, rotación y tendencias.
3. Profundiza en métricas específicas usando filtros interactivos.
4. Compara rendimiento entre períodos, productos o vendedores.
5. Identifica oportunidades y riesgos mediante alertas inteligentes.
6. Exporta insights para presentaciones o toma de decisiones.
7. Configura alertas automáticas para métricas críticas.

**Escenarios Alternativos:**  
- Puede crear dashboard personalizado según necesidades del negocio.
- Puede programar reportes ejecutivos automatizados.
- Puede integrar datos externos para análisis más completo.
- Puede usar predicciones basadas en histórico para planificación.

**Restricciones:**  
- Datos en tiempo real para decisiones operativas críticas.
- Acceso a datos históricos según plan contratado.
- Segmentación de información según rol organizacional.
- Cumplimiento de normativas de protección de datos.

---

## Caso de Uso: Integración con Sistemas Externos

**Actor Principal:** ADMIN o técnico autorizado  
**Escenario Principal:**  
1. El administrador accede al módulo de integraciones.
2. Configura conexión con sistema contable, e-commerce o banco.
3. Establece mapeo de campos y reglas de sincronización.
4. Ejecuta prueba de conexión y valida transferencia de datos.
5. Programa sincronización automática según frecuencia requerida.
6. Monitorea estado de integraciones y resuelve errores.
7. Mantiene logs detallados para auditoría y troubleshooting.

**Escenarios Alternativos:**  
- Puede configurar webhooks para eventos en tiempo real.
- Puede establecer sincronización bidireccional con validaciones.
- Puede crear APIs personalizadas para sistemas específicos.
- Puede configurar backup automático antes de sincronizaciones.

**Restricciones:**  
- Validación de credenciales y permisos antes de sincronizar.
- Encriptación de datos sensibles en tránsito y reposo.
- Versionado de APIs para mantener compatibilidad.
- Rollback automático en caso de errores críticos.

---

## Buenas Prácticas y Seguridad (aplica a todos los casos)

- **Multi-tenancy:** Aislamiento completo de datos entre empresas.
- **Auditoría:** Registro automático de todas las operaciones críticas.
- **Validación:** Reglas de negocio específicas según rubro empresarial.
- **Performance:** Optimización para alto volumen de transacciones.
- **Backup:** Respaldo automático y recuperación ante desastres.
- **Compliance:** Cumplimiento de normativas fiscales y contables.
- **Mobile-first:** Diseño optimizado para dispositivos móviles.
- **Offline capability:** Funcionamiento sin conexión en operaciones críticas.
- **Real-time:** Sincronización en tiempo real para inventario y ventas.
- **Escalabilidad:** Arquitectura preparada para crecimiento empresarial.

---