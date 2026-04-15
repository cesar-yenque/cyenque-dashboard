# BFF-DASHBOARD

### CREACION DEL PROYECTO

Usé los siguientes comandos para la creación del proyecto

```bash
  - npm i -g @nestjs/cli
  - nest new bff-dashboard
```

### TECNOLOGIA

Usé la tecnologia NestJs por estar familiarizado con el lenguaje ademas aprovechar la versatilidad que tiene el lenguaje para poder consumir las apis requeridas.

### ARQUITECTURA

Usé una arquitectura DDD para la muestra del dominio "dashboard" que contiene el siguiente arquetipo

```bash
# src/dasboard
aplication (lógica de negocio)
  --  mappers
  --  services
domain (contratos (DTOs))
  --  dto
infrastructure
  --  external (consumo APIs externas)
```

### COMANDOS

Para ejecutar:

```bash
  - npm run start:dev
```

### PRUEBAS

En la carpeta TEST se tienen los archivos de pruebas.

### AMBIENTE

- Nodejs version 24.12.0
- Plataforma windows 64-bit

### 🤖 Uso de IA (Prompts Relevantes)

#### **Prompt 1 — Diseño del BFF**

Contexto: Estoy desarrollando un Backend For Frontend (BFF) en NestJS que consumirá múltiples APIs externas (weather + crypto).
Objetivo: Definir una arquitectura limpia basada en principios de Domain-Driven Design (DDD).

Requisitos:

- Separar domain, application, infrastructure.
- Crear mappers para normalizar respuestas externas.
- Evitar acoplamiento con APIs externas.

Solicito:

- Estructura de carpetas recomendada.
- Ejemplo de repository + mapper.
- Buenas prácticas para mantener escalabilidad.

Uso esperado:
Adaptaré la propuesta a mi caso específico, priorizando mantenibilidad y manejo de errores.

#### **Prompt 2 — Manejo de errores robusto**

Contexto: Mi BFF consume APIs externas que pueden fallar (timeouts, 4xx, 5xx).

Objetivo: Implementar manejo de errores resiliente.

Requisitos:

- Manejar fallos sin romper la respuesta al frontend.
- Retornar estructura consistente con errores parciales.
- Aplicar fallback values.

Solicito:

- Estrategia de manejo de errores en NestJS.
- Ejemplo usando try/catch + Promise.allSettled.
- Buenas prácticas para resiliencia.

Uso esperado:
Adaptaré el patrón a mi servicio actual, integrándolo con mis mappers existentes.

#### **Prompt 3 — Transformación de datos (mapper)**

Contexto: Recibo data compleja desde WeatherAPI con múltiples campos anidados.

Objetivo: Transformar la respuesta en un modelo simple para frontend.

Requisitos:

- Extraer temperatura, humedad, viento, sensación térmica.
- Manejar valores undefined.
- Normalizar estructura final.

Solicito:

- Ejemplo de mapper robusto.
- Estrategias para evitar errores por data incompleta.

Uso esperado:
Refinaré el mapper para ajustarlo a mi contrato final con el frontend.

#### **Prompt 4 — Variables de entorno**

Contexto: Necesito manejar claves API de forma segura en NestJS.

Objetivo: Configurar variables de entorno correctamente.

Requisitos:

- Uso de ConfigModule.
- Evitar hardcodeo.
- Compatibilidad con distintos entornos.

Solicito:

- Ejemplo de configuración.
- Buenas prácticas de seguridad.

Uso esperado:
Aplicaré la configuración en mi proyecto para desacoplar credenciales del código.

#### **Prompt 5 — Testing con Jest**

Contexto: Quiero validar la lógica del BFF mediante pruebas unitarias.

Objetivo: Implementar testing con Jest.

Requisitos:

- Testear mapper y service.
- Mockear llamadas externas (fetch).
- Validar manejo de errores.

Solicito:

- Ejemplo de test completo.
- Estrategia de mocking.

Uso esperado:
Adaptaré los tests a mi estructura DDD y casos reales.
