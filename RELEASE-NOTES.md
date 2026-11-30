# CX Workspace 0.10.39

- Acelera la revisión de expedientes desde Sheets al evitar reescribir fórmulas y validaciones en cada actualización.
- Limita la consulta automática de filas seleccionadas al módulo de Carga desde Sheets.
- Indica cuando no hay filas seleccionadas para revisión.

# CX Workspace 0.10.38

- Rediseña el reporte con indicadores visuales de ventas, reclamos, ejecución y mitigación.
- Incorpora la tendencia mensual de las tasas y gráficos de motivos, canales, áreas, equipos y lotes.
- Reduce el texto y agrega explicaciones breves; el PDF mantiene el mismo diseño y no calcula tasas por lote sin volumen vendido.

# CX Workspace 0.10.37

- Reorganiza el dashboard en tarjetas de gráficas con el mismo espaciado, escala y leyendas legibles.
- Acomoda las gráficas de motivos en una cuadrícula equilibrada y evita que sus etiquetas se amontonen.
- Mueve “Análisis por equipo y lote” debajo de “Reclamos por área responsable”.
- Mantiene los colores de categorías consistentes entre las gráficas y los rankings.

# CX Workspace 0.10.36

- Reorganiza el dashboard con indicadores agrupados para ventas, reclamos, ejecución y mitigación, con tasas visibles junto a sus importes.
- Añade rankings interactivos de equipos con más devoluciones, equipos con más fallas y lotes con más reclamos identificados por barcode.
- Al seleccionar un modelo o lote se muestran sus expedientes y el desglose de fallas sin duplicar reclamos.
- Usa colores diferenciados y armonizados para distinguir las métricas y gráficas.

# CX Workspace 0.10.35

- El total ejecutado conserva los reembolsos al comprador aunque el equipo pase después a Reparación o quede archivado.
- Incluye en el cálculo los expedientes de octubre que ya tenían un cierre con reembolso al comprador.

# CX Workspace 0.10.34

- Ajusta la referencia de consulta en Sheets para que septiembre quede histórico al iniciar noviembre.

# CX Workspace 0.10.33

- Actualiza la verificación del histórico para conservar el mes actual y el mes anterior en Supabase.

# CX Workspace 0.10.32

- Corrige la comprobación del periodo retenido: octubre queda activo y septiembre pasa al histórico al comenzar noviembre.

# CX Workspace 0.10.31

- Mantiene octubre visible y editable en Devoluciones y Reparación durante noviembre.
- Septiembre y meses anteriores se consultan por folio o pedido; sus ajustes se guardan en Sheets sin reactivar el flujo.
- Al cambiar de mes, restaura el mes recién concluido a Supabase y conserva en Sheets los meses más antiguos.
- Corrige los datos de referencia del archivado para reflejar el periodo de retención actualizado.

# CX Workspace 0.10.30

- Octubre permanece visible y operativo en Devoluciones y Reparación, con expediente editable y guardado en Supabase.
- Septiembre y meses anteriores salen de las listas activas y se consultan desde la búsqueda global por folio o pedido.
- Los históricos permiten corregir datos generales; los expedientes de servicio también conservan edición técnica. Los cambios se guardan en Sheets y no reabren su flujo operativo.
- Al iniciar el nuevo periodo, la primera consulta restaura el mes anterior a Supabase y mantiene en Sheets los meses más antiguos.

# CX Workspace 0.10.29

- Se habilita editar la información técnica de cualquier expediente histórico que permanezca en Reparación, incluidos los casos de devolución.
- Los cambios se guardan en el histórico de Sheets; el expediente sigue cerrado y fuera de los módulos activos.

# CX Workspace 0.10.28

- Se corrige la referencia al módulo auxiliar de carga desde Sheets para la publicación del servicio.
- La búsqueda global encuentra expedientes históricos por pedido, serie o barcode y abre su ficha técnica en Reparación.
- Reparación puede actualizar la información técnica de expedientes históricos; los cambios se guardan en Sheets y el expediente permanece en el histórico, sin enviarse a módulos activos.

# CX Workspace 0.10.26

- Se crean los instaladores macOS con un empaquetado de disco de instalación independiente.
- Los expedientes de meses archivados en Sheets quedan fuera del trabajo activo y en consulta de solo lectura.

# CX Workspace 0.10.25

- La lectura fallida del histórico no altera el estado activo; los históricos cerrados se mantienen intactos.

# CX Workspace 0.10.24

- Los expedientes históricos también se bloquean en el servicio, para que no puedan moverse ni modificarse.
- La validación confirma el modo de solo lectura de los históricos.

# CX Workspace 0.10.23

- La app identifica como históricos los expedientes de meses anteriores, aunque la API aún no devuelva la marca histórica.
- Los históricos no aparecen como trabajo activo y quedan en modo de consulta desde la búsqueda.

# CX Workspace 0.10.22

- Los expedientes históricos sin fecha válida no bloquean la carga de otros registros; solo se marcan con periodos archivados reconocidos.

# CX Workspace 0.10.21

- Los expedientes de meses archivados en Sheets se identifican como históricos y cerrados.
- Los históricos dejan de aparecer como trabajo activo y no generan pendientes operativos.
- Se conservan para consulta y análisis, en modo de solo lectura; no se duplican ni se alteran sus importes.

# CX Workspace 0.10.20

- La carga desde Sheets lee hasta la fila 999, incluidas las filas nuevas posteriores a la 101.
- La detección automática consulta primero las casillas marcadas para reducir lecturas innecesarias.

# CX Workspace 0.10.19

- Cambiar entre «Bandeja» y «Recibidos» mantiene abierto el panel de notificaciones.
- «Marcar todo como leído» conserva compatibilidad con el servicio compartido mientras se actualiza.
- Los errores de lectura aparecen dentro del panel sin borrar su contenido.

# CX Workspace 0.10.18

- Notificaciones divididas entre «Bandeja» para comentarios dirigidos y «Recibidos» para movimientos operativos.
- «Marcar todo como leído» se aplica a la bandeja visible y respeta el destinatario.
- Los movimientos hacia Reparación y Calidad notifican a usuarios activos con permiso para ver el módulo correspondiente.
- Menos consultas de notificaciones en segundo plano; leer o marcar notificaciones no vuelve a cargar el histórico completo.

# CX Workspace 0.10.17

- Las cargas con fecha del 31 de agosto de 2026 o anterior se identifican como históricas, se guardan en Sheets y no se envían a los módulos activos.
- Desde el 1 de septiembre de 2026, la carga conserva su destino normal según el tipo y la recepción del equipo.
- La guía de captura y la vista previa indican la regla de fecha para reducir errores al importar históricos.

# CX Workspace 0.10.16

- Al marcar filas en “Carga rápida”, CX Workspace actualiza automáticamente “Revisión de la carga” mientras está abierto con sesión de administrador. La carga solo se agrega después de la confirmación del administrador.
- “Carga desde Sheets” ahora solo aparece y funciona para Administradores; se rechazan también cuentas con permisos antiguos de Ingresos.
- La columna AM de “Carga rápida” contiene casillas para seleccionar qué filas se revisarán y sincronizarán. Las demás permanecen intactas.
- La revisión de CX Workspace muestra únicamente las filas seleccionadas y conserva la confirmación previa a la importación.
