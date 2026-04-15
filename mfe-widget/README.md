# MFE-WIDGET

### CREACION DE PROYECTO

Usé los siguientes comandos para la creación del proyecto

```bash
  - ng new mfe-widget --standalone --routing=false --style=css
  - npm install single-spa single-spa-angular
  - ng add single-spa-angular
```

### SINGLE-SPA

Desarrollé el proyecto mfe-widget usando single-spa para poder compartir el microfrontend que va ser consumido por root-config (shell)

### ARQUITECTURA

Escogí arquitectura DDD para la construccion de este microfrontend el dominio se desarrolló raiz del proyecto teniendo el siguiente arquitipo:

```bash
- application
- domain
- infrastruture
- presentation
- services
```

### PRUEBAS

Desarrollé archivos de test en la capa de presentation

```bash
- dashboard.widget.component.spec.ts
- dashboard.facade.spec.ts
- dashboard.store.spec.ts
```

### COMANDOS

Para ejecutar:

```bash
  - npm run start
```

### AMBIENTE

- Nodejs version 24.12.0
- Plataforma windows 64-bit

### 🤖 Uso de IA (Prompts Relevantes)

#### **Prompt 1 — Arquitectura DDD en Angular**

Contexto: Estoy desarrollando un microfrontend en Angular 21.

Objetivo: Aplicar DDD en frontend.

Requisitos:

- Separar domain, application, infrastructure, presentation.
- Usar facade.
- Mantener componentes limpios.

Solicito:

- Estructura de carpetas.
- Ejemplo práctico.

Uso esperado:
Adaptaré la estructura a mi proyecto real.

#### **Prompt 2 — Uso de signals**

Contexto: Quiero manejar estado con signals en Angular 21.

Objetivo: Reemplazar patrones complejos de RxJS.

Requisitos:

- Crear store con signals.
- Exponer estado readonly.
- Manejar loading y error.

Solicito:

- Ejemplo completo.
- Buenas prácticas.

Uso esperado:
Refinaré el store para integrarlo con mi facade.

#### **Prompt 3 — Facade pattern**

Contexto: Necesito desacoplar UI de lógica de negocio.

Objetivo: Implementar facade.

Requisitos:

- Orquestar use cases.
- Exponer estado a componentes.

Solicito:

- Ejemplo de facade.
- Relación con store.

Uso esperado:
Adaptaré el facade a mis casos de uso reales.

#### **Prompt 4 — Testing Angular con Jest**

Contexto: Estoy usando Angular 21 con Jest.

Objetivo: Configurar testing correctamente.

Requisitos:

- Soporte para templates HTML.
- Uso de TestBed.
- Manejo de inject().

Solicito:

- Configuración completa.
- Ejemplo de test.

Uso esperado:
Ajustaré la configuración a mi proyecto.

#### **Prompt 5 — UI + manejo de estados**

Contexto: Quiero mostrar loading, error y data en UI.

Objetivo: Mejorar experiencia de usuario.

Requisitos:

- Uso de @if y signals.
- Manejo visual de errores.
- Feedback en tiempo real.

Solicito:

- Ejemplo de componente.
- Buenas prácticas UX.

Uso esperado:
Adaptaré la UI a mi diseño final.
