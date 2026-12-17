# Dirección de diseño — Del dispositivo a la nube

Estado: dirección propuesta para la primera landing. Propietario: diseño. Fuente de contenido: PERFIL.md. No incorpora logros ni certificaciones nuevos.

## Intención

Una presentación personal serena y precisa, con una pieza gráfica que explica la conexión entre electrónica, IA y cloud. La referencia de Dennis orienta el ritmo editorial y la presencia tipográfica; Apple orienta la jerarquía y la progresión visual. La composición, textos e interacciones serán propios.

Personalidad: curioso, resolutivo y cercano. Un visitante debe entender quién es Jesús y acceder a su trabajo sin esperar una introducción ni aprender a navegar un escenario. Primer contenido visible inmediatamente. Sin pantalla de carga, sonido, cursor personalizado obligatorio ni desplazamiento interceptado.

## Idea visual propia

Una misma línea de señal nace en una pequeña cuadrícula electrónica, cruza tres nodos —dispositivo, decisión, sistema— y termina en un conjunto ordenado de servicios. El dibujo alude a su trayectoria sin prometer una infraestructura que ya esté desplegada. SVG local ligero, siluetas geométricas y profundidad suave; el primer fotograma ya presenta una composición completa.

En escritorio, el titular ocupa la izquierda y la pieza visual la derecha. Un único nodo recibe acento de color. Al avanzar, la línea acompaña la transición al proyecto de visión artificial y se convierte en el separador del siguiente capítulo. En móvil la pieza se coloca bajo el texto y no bloquea la lectura.

Liquid glass: reservarlo para la navegación flotante y un pequeño rótulo sobre el gráfico. Debe transmitir profundidad mediante borde, transparencia y sombra; nunca convertir cada sección en una tarjeta brillante. El contenido largo vive sobre superficies opacas y legibles.

## Tokens

| Token            | Valor actual                    | Uso                                      |
| ---------------- | ------------------------------- | ---------------------------------------- |
| Fondo principal  | `#F6F5F1`                       | Marfil cálido                            |
| Superficie       | `#FFFEFA`                       | Proyecto y navegación                    |
| Texto principal  | `#172B40`                       | Tinta azul, titulares y botones          |
| Texto secundario | `#52606C`                       | Introducciones, fechas y anotaciones     |
| Titular de apoyo | `#526D8E`                       | Segundo renglón de portada               |
| Acento           | `#2859B3`                       | Enlaces, foco y señal                    |
| Salvia           | `#E8EFEB`                       | Trayectoria y estado del caso de estudio |
| Azul hielo       | `#E8EEF8`                       | Cierre de contacto y espacio de demo     |
| Progreso         | `#276D49`                       | Indicadores segmentados verdes           |
| Borde            | `#D4DDD9`                       | Separadores discretos                    |
| Cristal          | `rgba(255,254,250,.82)`         | Navegación con fallback opaco            |
| Sombra flotante  | `0 8px 32px rgba(23,43,64,.04)` | Navegación y objeto gráfico              |
| Radio            | 16px / 24px / 999px             | Superficies / visual / controles cápsula |

Ajuste del 17/12/2026: romper la uniformidad gris con una portada de tinta azul, halo estático azul/salvia, trayectoria tintada y cierre azul suave. Relieve contenido en el proyecto destacado mediante borde y sombra. Las listas conservan su estructura editorial; sin dependencias, nuevas peticiones ni degradados animados.

Espaciado base de 8px. Contenedor máximo 1200px; márgenes fluidos entre 24 y 64px. Separación de secciones entre 88 y 144px. No usar radio de cápsula para todo. Revalidar contraste con los colores finales, especialmente sobre cristal y fondos variables.

## Tipografía

Pila local sin descarga: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Mono únicamente para numeración y anotaciones pequeñas: `ui-monospace, "Cascadia Code", monospace`.

- H1: `clamp(3.2rem, 7vw, 6.8rem)`, peso 550–600 según disponibilidad, interlineado 1.02 y tracking moderado `-.045em`.
- H2: `clamp(2rem, 4vw, 4rem)`, interlineado 1.1.
- Cuerpo: 18–20px escritorio y 17–18px móvil, interlineado 1.6, máximo 60–65 caracteres por línea.
- Anotaciones: mínimo 13px. Los textos alemanes pueden ocupar más líneas; no imponer alturas fijas a titulares o botones.

## Estructura y copy ES

### Navegación

Marca: **Jesús Tinoco**. Enlaces: **Proyectos · Trayectoria · Sobre mí · Contacto**. Selector **ES / EN / DE** con idioma activo claro. Navegación flotante de cristal con controles grandes. En móvil, reducir enlaces visibles o usar un menú accesible; nunca comprimirlos hasta ser ilegibles.

### 1. Hero

Rótulo: **INGENIERÍA · IA · AUTOMATIZACIÓN**

Titular: **Del dispositivo a la nube.**

Presentación: **Soy Jesús Tinoco. Me gusta entender cómo funcionan las cosas y construir sistemas que las hagan funcionar mejor.**

Apoyo breve: **Electrónica, automatización e inteligencia artificial conectadas por una misma curiosidad.**

Acción principal: **Explorar proyectos ↗**. Acción secundaria: **Conocer mi trayectoria**. Nombre y acceso al contacto visibles sin interactuar con la pieza gráfica.

### 2. Proyecto destacado

Rótulo: **01 / VISIÓN ARTIFICIAL EN EL DISPOSITIVO**

Titular: **Una cámara. Un pistacho. Una decisión.**

Texto: **Un proyecto para conectar visión artificial, software y mecanismos físicos. Del modelo de clasificación a su ejecución en una Jetson Orin Nano.**

Etiquetas: **Python · OpenCV · Edge AI**. Acción: **Explorar el proyecto**. Mostrar el enlace al repositorio como enlace externo; no presentarlo como caso completo hasta verificar su contenido. Sin cifras de precisión o velocidad sin medición.

Visual inicial: esquema SVG editorial claramente identificable como esquema, sin foto inventada del prototipo. Sustituir o acompañar con fotografías propias cuando estén disponibles.

### 3. Lo que estoy construyendo

Titular: **Automatizar con criterio.**

Texto: **Un laboratorio para explorar infraestructura reproducible, automatización e IA aplicada a problemas concretos.**

Tres entradas compactas: **IAM Automation Sandbox**, **Terraform Azure Lab**, **Terraform Plan Reviewer**. Cada una debe mostrar estado **Propuesta** hasta existir implementación verificable. Evitar insinuar disponibilidad mediante botones de demo vacíos. Presentarlas como lista editorial numerada, no como una cuadrícula de servicios de agencia.

### 4. Trayectoria

Titular: **Una base de ingeniería. Una evolución hacia cloud.**

Dos o tres hitos legibles: Ingeniería de Telecomunicaciones, prácticas AICIA y experiencia IAM/automatización descrita en el CV. Mantener fecha y fuente de actualización visibles en la página de CV. No afirmar continuidad actual en Fujitsu hasta confirmarla. AZ-104 está completada según confirmación expresa de Jesús el 17/12/2026: corresponde a certificaciones obtenidas y queda fuera de las barras de objetivos en curso. No inventar fecha de obtención ni enlace de credencial.

Acción: **Ver mi perfil profesional**. Hasta tener PDF actualizado, evitar un botón de descarga que no funciona.

### 5. Sobre mí

Titular: **La curiosidad también es una forma de trabajar.**

Texto: **Me interesan los problemas que obligan a conectar disciplinas: una señal que hay que interpretar, un proceso que se puede simplificar o una idea que merece convertirse en prototipo.**

Esta sección admitirá una fotografía y una nota escrita por Jesús. No añadir aficiones ni rasgos biográficos no confirmados.

### 6. Contacto

Titular: **Hablemos de lo que viene.**

Texto: **Puedes conocer más sobre mi trabajo o escribirme para conversar sobre ingeniería, cloud y automatización.**

Correo, LinkedIn y GitHub. Pie con idioma y copyright. Sin formulario que aparente enviar mensajes si no existe backend.

## Movimiento

| Interacción                | Especificación inicial                                                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Entrada de portada         | Texto visible desde el primer render; desplazamiento decorativo opcional de 12px y opacidad en 500ms, sin ocultar información si falla JS |
| Navegación                 | Cambio de fondo/sombra en 180–220ms; enlaces sin rebote magnético                                                                         |
| Gráfico de señal           | Dibujo progresivo SVG de 700–1000ms una sola vez cuando está visible; no bucle continuo                                                   |
| Entrada de sección         | Desplazamiento vertical de 16–24px y opacidad en 450–650ms; escalonado máximo 70ms                                                        |
| Proyecto                   | Imagen/esquema escala hasta 1.015 en 300ms al hover, también con foco; sin mover el objetivo de clic                                      |
| Transición entre capítulos | Continuidad mediante línea y composición; si hay parallax, limitar a 24px y desactivarlo en táctil/reduced-motion                         |
| Cambio de idioma           | Mantener contexto de sección cuando sea viable, sin introducción repetida ni efecto de escritura                                          |

Curva común: `cubic-bezier(.22, 1, .36, 1)`. Respuestas de controles 150–220ms; transiciones narrativas hasta 650ms. Evitar animar blur o filtros grandes continuamente. Animar transform/opacity; el backdrop blur queda fijo y pequeño.

## Accesibilidad y rendimiento

- `prefers-reduced-motion: reduce`: eliminar desplazamiento, dibujo animado y parallax. Gráfico final estático, contenido inmediatamente visible.
- Desplazamiento nativo, enlace para saltar al contenido, landmarks, un H1 y jerarquía de encabezados correcta.
- Navegación usable con teclado; foco azul visible sobre blanco y cristal. Tamaño de control objetivo cercano a 44px.
- Elementos decorativos fuera del árbol accesible. Si el diagrama explica contenido, incluir alternativa textual concisa.
- Glass con fallback opaco y contraste suficiente sobre todos los contenidos que pasen por detrás.
- No loaders, vídeos de portada ni 3D para esta base. SVG/CSS locales; evitar paquetes solo para un efecto.
- Comprobar 360px, 768px y 1440px; zoom al 200%; contenido largo en alemán; JS desactivado; móvil táctil; menú por teclado y movimiento reducido.
- Objetivo de carga de la base: HTML/CSS/JS comprimidos por debajo de 150KB, excluyendo futuras fotos. Es un presupuesto de diseño, no una medición ya realizada.

## Criterio de aceptación de la primera entrega

Hero y secciones completas, un gráfico propio ligero y una transición narrativa representativa. Revisar visualmente escritorio y móvil antes de extender más efectos. No aceptar una animación porque existe: debe reforzar jerarquía o continuidad sin retrasar lectura ni navegación. No prometer ausencia total de fallos; documentar qué se ha probado y qué falta.
