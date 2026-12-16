# Referencias analizadas — 16/12/2026

Selección por adecuación al problema, claridad de responsabilidades, separación entre herramientas e instrucciones y posibilidad de validación. No es un ranking exhaustivo ni una auditoría de todo el código. Los contratos locales son redacción propia; no se ha instalado ni copiado código de estos repositorios.

| Repositorio                                                                   | Qué es                                           | Qué adoptamos                                               | Límite                                                |
| ----------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------- | ----------------------------------------------------- |
| [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills)           | Skills especializadas                            | Procedimientos Terraform y validación                       | Skill no equivale a agente ejecutándose               |
| [wshobson/agents](https://github.com/wshobson/agents)                         | Catálogo comunitario de roles, skills y comandos | Especialización y reparto de responsabilidades              | Revisar cada componente; no instalar catálogo entero  |
| [contains-studio/agents](https://github.com/contains-studio/agents)           | Subagentes orientados a Claude Code              | Roles enfocados y entregables concretos                     | Sus archivos no configuran Codex directamente         |
| [anthropics/skills](https://github.com/anthropics/skills)                     | Procedimientos reutilizables                     | Instrucciones acompañadas de recursos                       | Revisar licencia por componente si se reutiliza       |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | SDK ejecutable                                   | Futura demo de revisión de planes con herramientas acotadas | Requiere backend y modelo; coste separado del hosting |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)           | Orquestación con estado                          | Futura recuperación de flujos largos                        | Complejidad innecesaria para empezar el portfolio     |

Decisión: orquestación nativa Codex y cuatro especialistas locales. Un coordinador principal planifica e integra. No hace falta mantener servidores, bases vectoriales o varios proveedores para esta primera fase.

Configuración contrastada con [documentación de subagentes de Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents): .codex/agents/*.toml con name, description y developer_instructions. Compatibilidad depende del cliente instalado; validar reconocimiento al abrir la carpeta. Se han verificado sintaxis y archivos, no la carga en una nueva sesión de Codex.

Hosting: [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) está disponible con GitHub Free en repositorios públicos sujeto a límites. Usar subdominio github.io; un dominio propio es opcional y normalmente cuesta dinero. Esto no hace gratuitas las inferencias IA.
