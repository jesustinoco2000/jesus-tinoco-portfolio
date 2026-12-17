# Validación de la landing — 16/12/2026

## Iteración de movimiento y contenido personal — 17/12/2026

- 25 pruebas Chromium correctas, incluidos hobbies/objetivos en tres idiomas, scroll y cambio dinámico de movimiento reducido; axe sin infracciones detectadas.
- 9 pruebas unitarias correctas: datos desconocidos sin barras o porcentajes, valores de estudio confirmados y rechazo de progreso/niveles inválidos.
- Build de 63.149 bytes sin comprimir, con cuatro HTML y todos los recursos locales; sin dependencias nuevas en el navegador.
- Revisión visual de objetivos y hobbies en escritorio y móvil. Corregido desbordamiento de palabras largas alemanas a 360/390px.
- Presentación actualizada a ingeniero de telecomunicaciones. Se conserva la descripción factual de las prácticas; no se atribuye una especialización en electrónica.
- Progreso AZ-104 y nivel de alemán todavía desconocidos; se muestran como pendientes, sin números inventados. Hobbies limitados a intereses declarados.
- Se mantienen los límites de cobertura y accesibilidad indicados abajo.

## Resultado local

- Build completo: raíz y documentos ES/EN/DE.
- Verificación estática: enlaces, anclas, metadatos de idioma, recursos y estructura básica, sin errores.
- Presupuesto medido: aproximadamente 49 KB sin comprimir para los cuatro HTML y todos los recursos locales. Sin fuentes remotas, imágenes raster ni bibliotecas en el navegador.
- Seis pruebas de regresión del verificador correctas.
- Veinte pruebas Playwright correctas en Chromium: los tres idiomas en 360, 390, 768 y 1440 px, funcionamiento sin JS, teclado, cambio de idioma conservando sección y movimiento reducido.
- Axe WCAG A/AA: ninguna violación detectada en las tres páginas. Es una comprobación automática, no una certificación de accesibilidad.
- Revisión visual de capturas desktop y móvil. Evidencias generadas por tests en artifacts/ (no versionadas).
- Revisión independiente corrigió el flujo de publicación: el job de despliegue depende de build, comprobación estática y navegador.
- Problemas encontrados y corregidos: desbordamiento de 3px en tablet y nombre accesible de marca distinto del texto visible.

## Límites

No se ha hecho una auditoría manual completa ni pruebas en Safari/Firefox o dispositivo físico. El presupuesto de bytes no es una medición de Core Web Vitals en producción. Los roles TOML tienen sintaxis válida; su carga en una nueva sesión Codex depende del cliente.

La trayectoria se atribuye al CV de diciembre de 2025 y necesita actualización. El enlace al clasificador procede de ese CV; contenido actual y resultados del repositorio no verificados. El pistacho y circuito son ilustraciones conceptuales propias, no fotografías del prototipo. No hay un PDF actualizado para descargar.

## Reproducción

Con Node 22.12+ y Python 3:

```powershell
npm ci
npm run check
npx playwright install chromium
npm run test:browser
npm run format:check
```

GitHub Actions repite las comprobaciones en Linux antes de publicar.
