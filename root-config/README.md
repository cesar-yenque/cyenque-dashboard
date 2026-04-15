# ROOT-CONFIG - ANGULAR

### CREACION DE PROYECTO

Usé los siguientes comandos para la creación del proyecto

```bash
  - npx create-single-spa
  - Directory → root-config
  - Type → single-spa root config
  - Package → npm
```

### SINGLE-SPA

Desarrollé el proyecto root-config (shell) usando single-spa para poder consumir el microfrontend que intermedio de la pagina principal se llama a mfe-widget para ser renderizado.

### PRUEBAS

En la carpeta TEST se tienen los archivos de pruebas.

### COMANDOS

Para ejecutar:

```bash
  - npm run start
```

### AMBIENTE

- Nodejs version 24.12.0
- Plataforma windows 64-bit

### 🤖 Uso de IA (Prompts Relevantes)

#### **Prompt 1 — Configuración base microfrontends**

Contexto: Estoy implementando un shell con single-spa para orquestar microfrontends.

Objetivo: Configurar correctamente el root-config.

Requisitos:

- Uso de constructRoutes y constructApplications.
- Import dinámico con SystemJS.
- Layout HTML con single-spa-router.

Solicito:

- Ejemplo funcional completo.
- Buenas prácticas para integración.

Uso esperado:
Adaptaré el layout y registro a mis microfrontends reales.

#### **Prompt 2 — Import maps y SystemJS**

Contexto: Tengo problemas resolviendo módulos en SystemJS.

Objetivo: Configurar correctamente import maps.

Requisitos:

- Resolver módulos locales.
- Evitar errores de "bare specifier".
- Integración con desarrollo local.

Solicito:

- Ejemplo de import map funcional.
- Estrategias de debugging.

Uso esperado:
Refinaré la configuración para entorno local y producción.

#### **Prompt 3 — Testing del shell**

Contexto: Quiero testear el root-config sin ejecutar single-spa real.

Objetivo: Mockear dependencias.

Requisitos:

- Mock de single-spa y single-spa-layout.
- Validar registerApplication y start.

Solicito:

- Ejemplo de test con Jest.
- Estrategia de aislamiento.

Uso esperado:
Adaptaré los mocks para validar mi flujo real de inicialización.

#### **Prompt 4 — Problemas con HTML layout**

Contexto: Jest falla al importar archivos HTML del layout.

Objetivo: Resolver compatibilidad.

Requisitos:

- Evitar errores de parsing.
- Mantener test aislado.

Solicito:

- Estrategias para mockear HTML.
- Configuración Jest adecuada.

Uso esperado:
Aplicaré el mock respetando la estructura requerida por single-spa.

#### **Prompt 5 — Arquitectura microfrontend**

Contexto: Quiero justificar el uso de microfrontends.

Objetivo: Definir beneficios y trade-offs.

Requisitos:

- Escalabilidad.
- Despliegue independiente.
- Complejidad añadida.

Solicito:

- Argumentos claros.
- Casos de uso.

Uso esperado:
Utilizaré estos argumentos para defender la arquitectura en entrevistas.
