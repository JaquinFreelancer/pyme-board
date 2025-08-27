# 🗺️ Mapa de rutas Frontend - Panel Administrativo Empresarial

> **Comentarios:**  
> - Este mapa define las rutas principales de la interfaz web para el panel administrativo empresarial (PyMEs).
> - Se basa en la estructura y entidades del ERD proporcionado y las mejores prácticas de UX empresarial.
> - Indica si la ruta es pública, requiere autenticación, o es específica para roles (ADMIN, MANAGER, SELLER, EMPLOYEE).
> - Diseño responsive y modular para adaptarse a diferentes rubros empresariales.

---

## Rutas públicas (accesibles para cualquier visitante)

| Ruta                       | Página/Componente                | Descripción                                         |
|----------------------------|----------------------------------|-----------------------------------------------------|
| `/`                        | LandingPage                      | Página principal con información del sistema        |
| `/features`                | FeaturesPage                     | Características y módulos del sistema              |
| `/pricing`                 | PricingPage                      | Planes y precios para empresas                     |
| `/demo`                    | DemoPage                         | Demostración interactiva del sistema               |
| `/industries`              | IndustriesPage                   | Soluciones por rubro empresarial                   |
| `/about`                   | AboutPage                        | Información sobre la empresa desarrolladora          |
| `/contact`                 | ContactPage                      | Formulario de contacto y información               |
| `/help`                    | HelpCenter                       | Centro de ayuda y documentación                    |
| `/legal/privacy`           | PrivacyPolicy                    | Política de privacidad                              |
| `/legal/terms`             | TermsOfService                   | Términos y condiciones                              |
| `/404`                     | NotFound                         | Página de error no encontrada                       |

---

## Rutas de autenticación y registro

| Ruta                       | Página/Componente                | Descripción                                        | Acceso    |
|----------------------------|----------------------------------|----------------------------------------------------|-----------|
| `/login`                   | Login                            | Formulario de login empresarial                   | Pública   |
| `/register`                | CompanyRegister                  | Registro de nueva empresa                          | Pública   |
| `/register/success`        | RegistrationSuccess              | Confirmación de registro exitoso                  | Pública   |
| `/verify-email`            | EmailVerification                | Verificación de email con token                   | Pública   |
| `/forgot-password`         | ForgotPassword                   | Solicitar recuperación de contraseña              | Pública   |
| `/reset-password/:token`   | ResetPassword                    | Formulario para restablecer contraseña            | Pública   |
| `/logout`                  | LogoutHandler                    | Acción de cierre de sesión                        | Usuarios  |

---

## Rutas del dashboard principal (requieren autenticación)

| Ruta                       | Página/Componente                | Descripción                                        | Roles      |
|----------------------------|----------------------------------|----------------------------------------------------|------------|
| `/dashboard`               | MainDashboard                    | Dashboard principal con KPIs y resúmenes          | Usuarios   |
| `/dashboard/sales`         | SalesDashboard                   | Dashboard específico de ventas                     | Usuarios   |
| `/dashboard/inventory`     | InventoryDashboard               | Dashboard específico de inventario                 | Usuarios   |
| `/dashboard/financial`     | FinancialDashboard               | Dashboard financiero                               | ADMIN, MANAGER |
| `/profile`                 | UserProfile                      | Perfil y configuración del usuario                | Usuarios   |
| `/company/settings`        | CompanySettings                  | Configuración de la empresa                        | ADMIN, MANAGER |
| `/notifications`           | NotificationCenter               | Centro de notificaciones                           | Usuarios   |

---

## Rutas de gestión de productos

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/products`                | ProductsList                     | Listado de productos con filtros                  | Usuarios          |
| `/products/create`         | ProductCreate                    | Crear nuevo producto                               | ADMIN, MANAGER    |
| `/products/:id`            | ProductDetail                    | Vista detallada del producto                       | Usuarios          |
| `/products/:id/edit`       | ProductEdit                      | Editar producto existente                          | ADMIN, MANAGER    |
| `/products/:id/images`     | ProductImageManager              | Gestión de imágenes del producto                   | ADMIN, MANAGER    |
| `/products/:id/inventory`  | ProductInventory                 | Gestión de stock del producto                      | Usuarios          |
| `/products/categories`     | CategoriesList                   | Gestión de categorías de productos                 | ADMIN, MANAGER    |
| `/products/categories/create` | CategoryCreate                | Crear nueva categoría                              | ADMIN, MANAGER    |
| `/products/categories/:id/edit` | CategoryEdit              | Editar categoría                                   | ADMIN, MANAGER    |
| `/products/import`         | ProductImport                    | Importar productos masivamente                     | ADMIN, MANAGER    |
| `/products/export`         | ProductExport                    | Exportar catálogo de productos                     | ADMIN, MANAGER    |
| `/products/barcode-scanner` | BarcodeScanner                  | Escáner de códigos de barras                       | Usuarios          |

---

## Rutas de gestión de inventario

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/inventory`               | InventoryOverview                | Vista general del inventario                       | Usuarios          |
| `/inventory/stock`         | StockManagement                  | Gestión de stock por producto                      | Usuarios          |
| `/inventory/movements`     | MovementHistory                  | Historial de movimientos                           | Usuarios          |
| `/inventory/movements/new` | CreateMovement                   | Registrar nuevo movimiento                         | ADMIN, MANAGER    |
| `/inventory/adjustments`   | StockAdjustments                 | Ajustes de inventario                              | ADMIN, MANAGER    |
| `/inventory/transfers`     | StockTransfers                   | Transferencias entre almacenes                     | ADMIN, MANAGER    |
| `/inventory/low-stock`     | LowStockAlert                    | Alertas de stock bajo                              | Usuarios          |
| `/inventory/valuation`     | InventoryValuation               | Valorización del inventario                        | ADMIN, MANAGER    |
| `/inventory/count`         | PhysicalCount                    | Conteo físico de inventario                        | ADMIN, MANAGER    |
| `/warehouses`              | WarehousesList                   | Gestión de almacenes                               | Usuarios          |
| `/warehouses/create`       | WarehouseCreate                  | Crear nuevo almacén                                | ADMIN, MANAGER    |
| `/warehouses/:id`          | WarehouseDetail                  | Detalle del almacén                                | Usuarios          |
| `/warehouses/:id/edit`     | WarehouseEdit                    | Editar almacén                                     | ADMIN, MANAGER    |

---

## Rutas de gestión de clientes

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/customers`               | CustomersList                    | Listado de clientes con filtros                   | Usuarios          |
| `/customers/create`        | CustomerCreate                   | Crear nuevo cliente                                | ADMIN, MANAGER, SELLER |
| `/customers/:id`           | CustomerDetail                   | Perfil completo del cliente                        | Usuarios          |
| `/customers/:id/edit`      | CustomerEdit                     | Editar información del cliente                     | ADMIN, MANAGER, SELLER |
| `/customers/:id/sales`     | CustomerSales                    | Historial de ventas del cliente                    | Usuarios          |
| `/customers/:id/payments`  | CustomerPayments                 | Historial de pagos del cliente                     | Usuarios          |
| `/customers/:id/balance`   | CustomerBalance                  | Estado de cuenta del cliente                       | Usuarios          |
| `/customers/:id/contacts`  | CustomerContacts                 | Gestión de contactos del cliente                   | ADMIN, MANAGER, SELLER |
| `/customers/import`        | CustomerImport                   | Importar clientes masivamente                      | ADMIN, MANAGER    |
| `/customers/export`        | CustomerExport                   | Exportar base de clientes                          | ADMIN, MANAGER    |
| `/customers/search`        | CustomerSearch                   | Búsqueda avanzada de clientes                      | Usuarios          |

---

## Rutas de gestión de ventas

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/sales`                   | SalesList                        | Listado de ventas con filtros                     | Usuarios          |
| `/sales/create`            | SaleCreate                       | Crear nueva venta/factura                          | ADMIN, MANAGER, SELLER |
| `/sales/:id`               | SaleDetail                       | Detalle completo de la venta                       | Usuarios          |
| `/sales/:id/edit`          | SaleEdit                         | Editar venta (solo en borrador)                    | ADMIN, MANAGER, SELLER |
| `/sales/:id/invoice`       | SaleInvoice                      | Vista e impresión de factura                       | Usuarios          |
| `/sales/:id/receipt`       | SaleReceipt                      | Vista e impresión de recibo                        | Usuarios          |
| `/sales/quotes`            | QuotesList                       | Gestión de cotizaciones                            | ADMIN, MANAGER, SELLER |
| `/sales/quotes/create`     | QuoteCreate                      | Crear nueva cotización                             | ADMIN, MANAGER, SELLER |
| `/sales/quotes/:id`        | QuoteDetail                      | Detalle de cotización                              | Usuarios          |
| `/sales/quotes/:id/convert` | QuoteToSale                     | Convertir cotización en venta                      | ADMIN, MANAGER, SELLER |
| `/sales/pending`           | PendingSales                     | Ventas pendientes de pago                          | Usuarios          |
| `/sales/today`             | TodaySales                       | Ventas del día actual                              | Usuarios          |
| `/sales/pos`               | PointOfSale                      | Punto de venta (POS) simplificado                  | ADMIN, MANAGER, SELLER |

---

## Rutas de gestión de pagos

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/payments`                | PaymentsList                     | Listado de pagos recibidos                        | Usuarios          |
| `/payments/create`         | PaymentCreate                    | Registrar nuevo pago                               | ADMIN, MANAGER, SELLER |
| `/payments/:id`            | PaymentDetail                    | Detalle del pago                                   | Usuarios          |
| `/payments/:id/edit`       | PaymentEdit                      | Editar información del pago                        | ADMIN, MANAGER    |
| `/payments/:id/receipt`    | PaymentReceipt                   | Recibo del pago                                    | Usuarios          |
| `/payments/pending`        | PendingPayments                  | Pagos pendientes de aplicar                        | Usuarios          |
| `/payments/allocate`       | PaymentAllocation                | Aplicar pagos a ventas específicas                 | ADMIN, MANAGER, SELLER |
| `/accounts-receivable`     | AccountsReceivable               | Cuentas por cobrar                                 | Usuarios          |

---

## Rutas de gestión de proveedores

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/suppliers`               | SuppliersList                    | Listado de proveedores                            | Usuarios          |
| `/suppliers/create`        | SupplierCreate                   | Crear nuevo proveedor                              | ADMIN, MANAGER    |
| `/suppliers/:id`           | SupplierDetail                   | Perfil completo del proveedor                      | Usuarios          |
| `/suppliers/:id/edit`      | SupplierEdit                     | Editar información del proveedor                   | ADMIN, MANAGER    |
| `/suppliers/:id/purchases` | SupplierPurchases                | Historial de compras al proveedor                  | Usuarios          |
| `/suppliers/:id/balance`   | SupplierBalance                  | Estado de cuenta con proveedor                     | Usuarios          |

---

## Rutas de gestión de compras

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/purchases`               | PurchasesList                    | Listado de compras/órdenes                        | Usuarios          |
| `/purchases/create`        | PurchaseCreate                   | Crear nueva orden de compra                        | ADMIN, MANAGER    |
| `/purchases/:id`           | PurchaseDetail                   | Detalle de la compra                               | Usuarios          |
| `/purchases/:id/edit`      | PurchaseEdit                     | Editar orden de compra                             | ADMIN, MANAGER    |
| `/purchases/:id/receive`   | PurchaseReceive                  | Recibir mercancía                                  | ADMIN, MANAGER    |
| `/purchases/:id/po`        | PurchaseOrder                    | Vista e impresión de orden de compra               | Usuarios          |
| `/purchases/pending`       | PendingPurchases                 | Órdenes pendientes de recibir                      | Usuarios          |
| `/accounts-payable`        | AccountsPayable                  | Cuentas por pagar                                  | Usuarios          |

---

## Rutas de reportes y analytics

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/reports`                 | ReportsCenter                    | Centro de reportes disponibles                     | Usuarios          |
| `/reports/sales`           | SalesReports                     | Reportes de ventas                                 | Usuarios          |
| `/reports/inventory`       | InventoryReports                 | Reportes de inventario                             | Usuarios          |
| `/reports/customers`       | CustomerReports                  | Reportes de clientes                               | Usuarios          |
| `/reports/financial`       | FinancialReports                 | Reportes financieros                               | ADMIN, MANAGER    |
| `/reports/custom`          | CustomReports                    | Reportes personalizados                            | ADMIN, MANAGER    |
| `/reports/builder`         | ReportBuilder                    | Constructor de reportes                            | ADMIN, MANAGER    |
| `/reports/:id`             | ReportViewer                     | Visualizador de reporte específico                 | Usuarios          |
| `/analytics`               | AnalyticsCenter                  | Centro de análisis y métricas                      | Usuarios          |
| `/analytics/sales-trends`  | SalesTrends                      | Tendencias de ventas                               | Usuarios          |
| `/analytics/performance`   | PerformanceAnalytics             | Análisis de rendimiento                            | ADMIN, MANAGER    |

---

## Rutas de administración del sistema (solo ADMIN)

| Ruta                       | Página/Componente                | Descripción                                        | Roles      |
|----------------------------|----------------------------------|----------------------------------------------------|------------|
| `/admin`                   | AdminPanel                       | Panel principal de administración                  | ADMIN      |
| `/admin/users`             | UserManagement                   | Gestión de usuarios de la empresa                  | ADMIN      |
| `/admin/users/create`      | UserCreate                       | Crear nuevo usuario                                | ADMIN      |
| `/admin/users/:id`         | UserDetail                       | Detalle del usuario                                | ADMIN      |
| `/admin/users/:id/edit`    | UserEdit                         | Editar usuario                                     | ADMIN      |
| `/admin/roles`             | RoleManagement                   | Gestión de roles y permisos                        | ADMIN      |
| `/admin/roles/create`      | RoleCreate                       | Crear nuevo rol                                    | ADMIN      |
| `/admin/roles/:id/edit`    | RoleEdit                         | Editar rol y permisos                              | ADMIN      |
| `/admin/company`           | CompanyManagement                | Configuración avanzada de la empresa               | ADMIN      |
| `/admin/modules`           | ModuleManagement                 | Activar/desactivar módulos del sistema             | ADMIN      |
| `/admin/settings`          | SystemSettings                   | Configuraciones del sistema                        | ADMIN      |
| `/admin/audit`             | AuditLogs                        | Logs de auditoría del sistema                      | ADMIN      |
| `/admin/backup`            | BackupManagement                 | Gestión de respaldos                               | ADMIN      |

---

## Rutas de configuración y herramientas

| Ruta                       | Página/Componente                | Descripción                                        | Roles              |
|----------------------------|----------------------------------|----------------------------------------------------|-------------------|
| `/settings`                | GeneralSettings                  | Configuraciones generales                          | ADMIN, MANAGER    |
| `/settings/company`        | CompanySettings                  | Información de la empresa                          | ADMIN, MANAGER    |
| `/settings/taxes`          | TaxSettings                      | Configuración de impuestos                         | ADMIN, MANAGER    |
| `/settings/currencies`     | CurrencySettings                 | Configuración de monedas                           | ADMIN, MANAGER    |
| `/settings/integrations`   | IntegrationSettings              | Integraciones con terceros                         | ADMIN             |
| `/tools`                   | ToolsCenter                      | Centro de herramientas                             | ADMIN, MANAGER    |
| `/tools/import`            | ImportCenter                     | Centro de importación masiva                       | ADMIN, MANAGER    |
| `/tools/export`            | ExportCenter                     | Centro de exportación                              | ADMIN, MANAGER    |
| `/tools/backup`            | BackupTools                      | Herramientas de respaldo                           | ADMIN             |
| `/tools/maintenance`       | MaintenanceTools                 | Herramientas de mantenimiento                      | ADMIN             |

---

## Rutas especiales y funcionales

| Ruta                       | Página/Componente                | Descripción                                        | Acceso     |
|----------------------------|----------------------------------|----------------------------------------------------|------------|
| `/print/invoice/:id`       | InvoicePrint                     | Vista de impresión de factura                      | Usuarios   |
| `/print/receipt/:id`       | ReceiptPrint                     | Vista de impresión de recibo                       | Usuarios   |
| `/print/po/:id`            | PurchaseOrderPrint               | Vista de impresión de orden de compra              | Usuarios   |
| `/print/barcode/:id`       | BarcodePrint                     | Impresión de códigos de barras                     | Usuarios   |
| `/embed/dashboard`         | EmbeddedDashboard                | Dashboard embebido                                 | Usuarios   |
| `/api-docs`                | APIDocumentation                 | Documentación de la API                            | ADMIN      |
| `/health`                  | SystemHealth                     | Estado del sistema                                 | Sistema    |

---

## Consideraciones y buenas prácticas

- **Responsive Design:** Todas las rutas optimizadas para desktop, tablet y móvil.
- **Progressive Web App (PWA):** Funcionalidad offline y instalación en dispositivos.
- **Lazy Loading:** Carga diferida de módulos para optimizar rendimiento inicial.
- **Breadcrumbs:** Navegación contextual en todas las secciones administrativas.
- **Search Global:** Barra de búsqueda global accesible desde cualquier ruta.
- **Shortcuts:** Atajos de teclado para acciones frecuentes (Ctrl+N, Ctrl+S, etc.).
- **Multi-idioma:** Soporte para múltiples idiomas según configuración de empresa.
- **Temas:** Personalización de colores y marca según la empresa.
- **Accesibilidad:** Cumplimiento WCAG para usuarios con discapacidades.
- **Analytics:** Tracking de uso para mejorar UX empresarial.
- **Cache:** Estrategias de cache inteligente para datos frecuentes.
- **Error Handling:** Manejo elegante de errores con opciones de recuperación.
- **Print Styles:** Hojas de estilo optimizadas para impresión de documentos.

---