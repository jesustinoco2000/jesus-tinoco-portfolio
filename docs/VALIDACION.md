# Validación de la landing — 16/12/2026

## Paleta y profundidad — 17/12/2026

- Marfil, tinta azul, acento cobalto y superficies salvia/azul hielo; progreso verde conservado. Cambios en CSS compartido y superficies del caso, sin nuevas peticiones ni dependencias.
- 59 pruebas Chromium y 20 pruebas unitarias correctas. Comprobados los tres idiomas, tamaños de 360 a 1440px, navegación, movimiento reducido, contenido sin JavaScript y escaneos axe A/AA sin infracciones detectadas.
- Siete HTML y 141.636 bytes sin comprimir; presupuesto de 153.600 bytes. Incremento de 666 bytes respecto a la versión anterior; no equivale a una medición de Core Web Vitals.
- Capturas locales de portada, trayectoria, proyecto y contacto revisadas en escritorio; portada y página completa en móvil. Se mantienen los límites de navegadores y dispositivos indicados abajo.

## Cuatro objetivos de aprendizaje — 17/12/2026

- Alemán hacia A2 60%, AB-620 40%, Terraform 70% y AWS Cloud Practitioner CLF-C02 20%, según los valores del propietario. Misma presentación en los tres idiomas; no se atribuyen certificaciones ni niveles obtenidos.
- 20 pruebas unitarias correctas: esquema de objetivos, rechazo de duplicados/datos inválidos, valores exactos, etiquetas accesibles completas y progreso separado de credenciales.
- Cada segmento usa un solo elemento y un pseudo-elemento CSS para reducir el HTML sin cambiar cobertura ni accesibilidad. Build completo de unos 141 KB sin comprimir, dentro del presupuesto de 150 KiB.

## Indicador segmentado compartido — 17/12/2026

- Componente único sin JavaScript para proyectos, certificaciones y plan de estudio de alemán. El clasificador muestra 85% en la tarjeta y el caso: 17 de 20 segmentos llenos, valor proporcionado por Jesús como estimación de desarrollo.
- Los valores desconocidos conservan segmentos neutros y texto pendiente, sin un porcentaje inventado ni rol de operación en curso. CEFR y avance del plan de alemán se mantienen separados.
- 18 pruebas unitarias correctas, incluidos 0%, 85%, 87,5%, 100%, datos inválidos y escape de etiquetas. Cobertura visual de segmentos, accesibilidad y ausencia de JS verificadas en navegador.
- Siete HTML y unos 150 KB sin comprimir para todo el sitio, dentro de 150 KiB. No se añaden dependencias ni animaciones continuas.

## Caso de estudio del clasificador — 17/12/2026

- Botón «Saber más» y tres páginas de caso: `/es/projects/pistachio/`, `/en/projects/pistachio/`, `/de/projects/pistachio/`.
- 13 tests unitarios: datos de objetivos, enlaces y límites de publicación de vídeo. Un vídeo privado no expone su ID en HTML; IDs de reproductor inválidos fallan el build.
- Suite integrada de 50 pruebas Chromium correcta: navegación, tres idiomas, cuatro tamaños, axe, ausencia de JS y vídeo sin solicitudes antes de pulsar. El reproductor público se valida con datos sintéticos y una respuesta local, no compartiendo un archivo privado para las pruebas.
- Siete HTML y unos 94 KB antes de compresión, incluidos todos los recursos locales. El vídeo externo no se incluye en el peso inicial ni se solicita al abrir la página.
- Revisión visual de portada del caso y móvil. Estado expresado en hitos, sin porcentaje global inventado; enlace al repositorio marcado como privado.
- Grabación de demostración localizada y muestreada: 4 min 49 s sin audio, interfaz de detección y estados del prototipo. No se convierte en una métrica de precisión ni se afirma equivalencia con el commit inspeccionado. Permisos actuales privados; activación pública pendiente de autorización del usuario.
- Se mantienen los límites de cobertura y accesibilidad descritos abajo.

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
