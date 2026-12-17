# 002 — Motion and personal interests

Objetivo: refinar el movimiento de portada sin penalizar la lectura o carga, presentar a Jesús como ingeniero de telecomunicaciones y añadir hobbies/objetivos.

Propietarios: coordinador (contenido, plantilla, datos, pruebas de objetivos), landing_build (CSS e interacciones), browser_tests (regresión en navegador), visual_design (propuesta y revisión independiente).

Aceptación: ES/EN/DE; scroll nativo; no animaciones en bucle o contenido oculto sin JS; preferencia de movimiento reducido dinámica; sin desbordamientos; hobbies limitados a intereses declarados; datos desconocidos sin porcentajes inventados; progreso de estudio diferenciado de certificación obtenida; nivel de alemán expresado con CEFR, no como porcentaje.

Datos editables: site/goals.json. null significa desconocido, nunca 0%. AZ-104 figuraba en preparación en 2025 y se presenta con ese contexto. Actualización de cifras y hobbies específicos pendiente de respuesta del usuario.

Validación: pruebas unitarias, Playwright/axe, capturas, revisión independiente y CI remota antes del despliegue.
