# 🧊 FridgAI

<div align="center">

### Tu nevera, ahora con inteligencia artificial 🤖

**Detecta ingredientes · Organiza tu nevera · Reduce el desperdicio · Descubre recetas · Consulta tu asistente**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![YOLO](https://img.shields.io/badge/YOLO-Computer%20Vision-00FFFF?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=0B2A3B)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Llama%203.2-333333?style=for-the-badge)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Git LFS](https://img.shields.io/badge/Git-LFS-F05032?style=for-the-badge&logo=git&logoColor=white)

---

_Proyecto de Machine Learning y realidad aumentada aplicado a la gestión inteligente de alimentos._

</div>

## 📖 ¿Qué es FridgAI?

**FridgAI** es una aplicación que utiliza inteligencia artificial, visión por computador y aprendizaje automático para facilitar la gestión de alimentos, descubrir recetas y contribuir a reducir el desperdicio alimentario.

Permite reconocer ingredientes mediante imágenes, gestionar un inventario personal y recomendar recetas según los alimentos disponibles.

Además, incorpora un sistema de gestión inteligente de fechas de caducidad que permite identificar alimentos próximos a caducar y adaptar las recomendaciones culinarias para favorecer su aprovechamiento.

La ampliación FridgAI Assistant incorpora un asistente conversacional contextualizado mediante Ollama y Llama 3.2.

La aplicación combina YOLO, un recomendador basado en TF-IDF y similitud coseno, un backend FastAPI y un frontend React/Vite. También conserva una interfaz Streamlit orientada a la interacción y al análisis de los modelos. La integración con Unity y Vuforia forma parte del alcance del proyecto.

## ✨ Funcionalidades principales

| Módulo                  | Descripción                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| 📸 Escáner Visual       | Reconocimiento con YOLO, subida de fotos, cámara web y visualización de bounding boxes   |
| 🥬 Mi Nevera            | Inventario persistente con cantidades, origen del ingrediente y gestión de productos     |
| 📅 Gestión de caducidad | Registro y edición de fechas, alertas automáticas, indicadores y filtros en Streamlit    |
| ♻️ Modo antidesperdicio | Recomendación inteligente de recetas que aprovechan alimentos próximos a caducar         |
| 🍽️ Recetas y Favoritos  | Recomendaciones del recetario, cobertura de ingredientes, filtros, detalles y favoritos  |
| 📊 Dashboard ML         | KPIs, comparativa de modelos, métricas YOLO y visualización del corpus                   |
| 🔐 Usuarios             | Registro, inicio y cierre de sesión mediante autenticación JWT                           |
| 🤖 Asistente de Cocina  | Chat contextualizado con inventario y recetas, historial de sesión y tiempo de respuesta |
| 🔗 API REST             | Comunicación entre clientes y backend mediante FastAPI                                   |
| 🥽 Realidad aumentada   | Integración mediante Unity y Vuforia                                                     |

## 🛠️ Tecnologías utilizadas

| Categoría                | Tecnologías                                      |
| ------------------------ | ------------------------------------------------ |
| Lenguaje                 | Python 3.12                                      |
| Frontend principal       | React, Vite, JavaScript                          |
| UI React                 | Lucide React, Framer Motion, Recharts            |
| Frontend alternativo     | Streamlit, Plotly                                |
| Entorno JavaScript       | Node.js, npm                                     |
| Backend                  | FastAPI, Uvicorn, Pydantic, requests             |
| Visión artificial        | YOLO, Ultralytics, OpenCV                        |
| Machine Learning         | scikit-learn, scikit-image                       |
| NLP y recomendación      | TF-IDF, similitud coseno                         |
| Recomendación contextual | Cobertura, urgencia de consumo y diversificación |
| IA generativa            | Ollama, Llama 3.2                                |
| Procesamiento de datos   | NumPy, Pandas, SciPy                             |
| Base de datos            | SQLite                                           |
| Gestión temporal         | datetime                                         |
| Autenticación            | JWT, bcrypt                                      |
| Realidad aumentada       | Unity, Vuforia, C#                               |
| Control de versiones     | Git, GitHub, Git LFS                             |

## 🏗️ Arquitectura

```mermaid
flowchart TD
    U["👤 Usuario"] --> F["🖥️ Frontend - React/Vite"]
    U --> S["Frontend - Streamlit"]
    U -.-> A["Unity/Vuforia"]

    F -->|HTTP / REST| B["⚙️ Backend - FastAPI"]
    S -->|HTTP / REST| B
    A -.->|HTTP / REST| B

    B --> D[("🗄️ SQLite")]
    B --> Y["📸 YOLO"]
    B --> R["🍽️ TF-IDF + similitud coseno"]
    B --> M["📊 Métricas ML"]
    B --> C["🤖 Módulo assistant.py"]

    D --> E["📅 Gestión de caducidad"]
    E --> W["♻️ Recomendador antidesperdicio"]
    R --> W
    W --> B

    D --> C
    R --> C
    C -->|HTTP local| O["Ollama - Llama 3.2"]
```

**Funcionamiento general:**

1. El usuario interactúa con React o Streamlit.
2. El frontend realiza solicitudes HTTP a FastAPI, incluyendo el token JWT cuando corresponde.
3. FastAPI utiliza los modelos entrenados y SQLite para procesar las peticiones.
4. El inventario almacena los ingredientes, cantidades, origen y fechas de caducidad opcionales.
5. El sistema identifica los alimentos próximos a caducar y los alimentos caducados.
6. El recomendador genera recetas mediante TF-IDF, similitud coseno y cobertura de ingredientes.
7. Si el modo antidesperdicio está activado, se incorpora la urgencia de consumo y una estrategia de diversificación de resultados.
8. En el chatbot de Streamlit, el backend recupera el inventario del usuario y las recomendaciones del recetario para contextualizar la consulta enviada a Ollama.
9. Los resultados se muestran en la interfaz correspondiente. Unity y Vuforia pueden utilizar la misma arquitectura REST para la integración de realidad aumentada.

## 📂 Estructura del proyecto

```text
FridgAI/
├── artifacts/              # Modelos entrenados y métricas
├── backend/
│   ├── main.py             # Endpoints FastAPI
│   ├── database.py         # Persistencia SQLite y gestión de caducidad
│   ├── auth.py             # Autenticación
│   ├── schemas.py          # Esquemas Pydantic
│   ├── ml_engine.py        # Inferencia y recomendación antidesperdicio
│   └── assistant.py        # Integración con Ollama
├── data/                   # Datos y recetas procesadas
├── datasets/               # Imágenes y etiquetas YOLO
├── frontend/
│   └── app.py              # Streamlit, chatbot y gestión de caducidad
├── frontend-react/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
├── ml/                     # Entrenamiento y evaluación ML
├── yolo_entrega/           # Archivos de entrega YOLO
├── script.py
├── requirements.txt
├── .gitignore
├── .gitattributes
└── README.md
```

La estructura incorpora las ampliaciones del chatbot y del recomendador antidesperdicio. Los cambios deben incorporarse a la rama correspondiente antes de integrarlos en `main`.

> **Nota sobre Realidad Aumentada (`FridgAI_AR`):** El proyecto cliente desarrollado en Unity y Vuforia (`FridgAI_AR`) no se encuentra subido en este repositorio de GitHub debido a que ocupa más de 100 MB y supera el límite permitido por la plataforma.

## 🚀 Instalación y ejecución

Instrucciones para Windows (PowerShell) y macOS (Terminal o Visual Studio Code). Ejecuta los comandos desde la raíz de FridgAI salvo cuando se indique lo contrario.

### 1. Requisitos previos

Es necesario tener instalado:

- [Python 3.12](https://www.python.org/downloads/)
- [Git](https://git-scm.com/)
- [Git LFS](https://git-lfs.com/)
- [Node.js y npm](https://nodejs.org/) (para React/Vite; versión compatible con el proyecto)
- [Ollama](https://ollama.com/download) (para el chatbot)
- Visual Studio Code (recomendado)

Comprueba las herramientas:

```bash
git --version
git lfs version
node --version
npm --version
ollama --version
```

En macOS, si dispones de Homebrew, puedes instalar Python y Git LFS con:

```bash
brew install python@3.12 git-lfs
```

### 2. Clonar el repositorio

**Windows (PowerShell):**

```powershell
git lfs install
git -c core.longpaths=true clone https://github.com/Llarkruks/FridgAI.git
cd FridgAI
git lfs pull
```

**macOS:**

```bash
git lfs install
git clone https://github.com/Llarkruks/FridgAI.git
cd FridgAI
git lfs pull
```

Git LFS permite descargar los archivos grandes del dataset y los modelos entrenados. Ten en cuenta que el proyecto de Unity (`FridgAI_AR`) no está incluido en el repositorio de GitHub porque ocupa más de 100 MB.

### 3. Crear y activar el entorno virtual

**Windows:**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Si PowerShell bloquea la activación:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

**macOS:**

```bash
python3.12 -m venv .venv
source .venv/bin/activate
```

### 4. Instalar las dependencias Python

Con el entorno virtual activado:

```bash
python --version
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m pip check
```

Si faltan las dependencias `pyarrow` o `cachetools`, instalarlas explícitamente y revisar su incorporación a `requirements.txt`:

```bash
python -m pip install pyarrow cachetools
```

No es necesario volver a entrenar los modelos para ejecutar la aplicación si todos los artefactos están disponibles.

### 5. Preparar Ollama (solo para el chatbot)

Abre Ollama o ejecuta en una terminal independiente:

```bash
ollama serve
```

Si ya está ejecutándose, no inicies una segunda instancia.

Comprueba los modelos disponibles:

```bash
ollama list
```

Si no aparece `llama3.2`, descárgalo desde otra terminal:

```bash
ollama pull llama3.2
```

Prueba el modelo:

```bash
ollama run llama3.2
```

Introduce una pregunta y utiliza `/bye` para salir de la conversación.

Mantén el servicio Ollama activo. Su API local utiliza el puerto 11434.

### 6. Iniciar el backend FastAPI

En una terminal situada en la raíz del proyecto, con `.venv` activado:

```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Espera a que aparezca `Application startup complete`. El arranque carga los modelos y el recetario en memoria e inicializa la base de datos.

- Backend: http://127.0.0.1:8000
- Estado: http://127.0.0.1:8000/health
- Swagger UI: http://127.0.0.1:8000/docs

Mantén esta terminal abierta.

Se puede añadir `--reload` durante el desarrollo si funciona correctamente en el entorno local.

```bash
python -m uvicorn backend.main:app --reload --port 8000
```

### 7. Iniciar el frontend React/Vite

En una nueva terminal:

```bash
cd frontend-react
npm install
npm run dev
```

Abre:

**http://localhost:5173**

O la URL que indique Vite.

FastAPI debe seguir ejecutándose en el puerto 8000.

No es necesario activar el entorno virtual Python para ejecutar React.

Las nuevas funcionalidades de gestión de caducidad y recomendación antidesperdicio están integradas en la interfaz Streamlit.

### 8. Iniciar el frontend Streamlit

Abre otra terminal situada en la raíz de FridgAI.

**Windows:**

```powershell
.\.venv\Scripts\Activate.ps1
python -m streamlit run frontend/app.py
```

**macOS:**

```bash
source .venv/bin/activate
python -m streamlit run frontend/app.py
```

Abre:

**http://localhost:8501**

Inicia sesión y selecciona el módulo deseado.

Para gestionar las fechas de caducidad, accede a **Mi Nevera**.

Para utilizar el recomendador antidesperdicio, accede a **Recetas y Favoritos** y activa la opción **Priorizar alimentos próximos a caducar**.

Para utilizar el asistente, selecciona **Asistente de Cocina** y comprueba que Ollama está activo.

### 9. Resumen de servicios

| Servicio   | Puerto | Necesario para                                                        |
| ---------- | ------ | --------------------------------------------------------------------- |
| FastAPI    | 8000   | Ambos frontends                                                       |
| React/Vite | 5173   | Interfaz React                                                        |
| Streamlit  | 8501   | Interfaz Streamlit, caducidad, recomendador antidesperdicio y chatbot |
| Ollama     | 11434  | Generación de respuestas del chatbot                                  |

React y Streamlit pueden ejecutarse simultáneamente, pero no es obligatorio.

Cada servicio debe permanecer activo mientras se utilice.

No es necesario ejecutar React, Unity ni Ollama para utilizar la gestión de caducidad y el recomendador antidesperdicio desde Streamlit.

## 🧠 Machine Learning y recomendación

### Reconocimiento visual

FridgAI utiliza YOLO para detectar varios ingredientes en una misma imagen, devolviendo clases, confianza y bounding boxes.

La memoria documenta una comparativa previa de clasificadores clásicos mediante características visuales y validación cruzada:

- K-Nearest Neighbors (KNN).
- Decision Tree.
- Gaussian Naive Bayes.
- Multilayer Perceptron (MLP).
- Support Vector Machine (SVM).
- Random Forest.
- HistGradientBoosting.

| Métrica documentada                     | Resultado |
| --------------------------------------- | --------: |
| Accuracy del mejor clasificador clásico |   72,90 % |
| YOLO mAP@50                             |   76,39 % |
| YOLO mAP@50–95                          |   54,39 % |
| YOLO Precision                          |   75,67 % |
| YOLO Recall                             |   71,84 % |

Estos resultados proceden de la memoria del proyecto. Accuracy y mAP corresponden a tareas diferentes y no son directamente comparables.

### Recomendador de recetas

El sistema normaliza los ingredientes del recetario, unifica sinónimos y vectoriza las recetas mediante TF-IDF.

A continuación, calcula la similitud coseno entre el inventario y las recetas y aplica una puntuación híbrida.

#### Modo estándar

El algoritmo original utiliza dos componentes:

```text
Score = 0.60 × cobertura de ingredientes
      + 0.40 × similitud coseno
```

La cobertura representa la proporción de ingredientes de una receta que están disponibles en el inventario.

La similitud coseno mide la proximidad entre la representación vectorial del inventario y la representación vectorial de cada receta.

El recomendador devuelve recetas existentes, ingredientes coincidentes y faltantes.

El vocabulario canónico actual de 57 ingredientes limita la cobertura real: una coincidencia del 100 % no garantiza que estén disponibles todos los ingredientes originales ni sus cantidades.

#### Modo antidesperdicio

El recomendador se amplía mediante la incorporación de información contextual relacionada con las fechas de caducidad.

El objetivo es favorecer el aprovechamiento de los alimentos próximos a caducar sin sacrificar la variedad de las recomendaciones.

La nueva función de puntuación incorpora tres componentes:

```text
Score = 0.50 × cobertura de ingredientes
      + 0.30 × similitud coseno
      + 0.20 × urgencia de consumo
```

| Componente          | Peso | Descripción                                                    |
| ------------------- | ---: | -------------------------------------------------------------- |
| Cobertura           | 50 % | Proporción de ingredientes disponibles para preparar la receta |
| Similitud coseno    | 30 % | Relevancia de la receta respecto al inventario                 |
| Urgencia de consumo | 20 % | Aprovechamiento de ingredientes próximos a caducar             |

La urgencia se calcula a partir de las fechas de caducidad registradas en el inventario.

Si no existen ingredientes urgentes o el usuario desactiva el modo antidesperdicio, se conserva la lógica de puntuación original.

Los pesos seleccionados constituyen una decisión de diseño heurística y pueden ajustarse mediante una evaluación experimental posterior.

#### Selección de recetas candidatas

El recomendador original selecciona inicialmente hasta 400 recetas candidatas mediante similitud coseno.

Esta estrategia permite reducir el coste computacional del proceso de recomendación.

Sin embargo, al incorporar nuevos ingredientes al inventario, las recetas que contienen alimentos urgentes pueden perder posiciones en la clasificación inicial.

Para evitar este problema, el modo antidesperdicio amplía el conjunto de candidatas:

1. Calcula la similitud coseno entre el inventario y el recetario.
2. Selecciona las 400 recetas con mayor similitud, o todas si hay menos de 400.
3. Identifica los ingredientes disponibles próximos a caducar.
4. Incorpora las recetas que contienen alguno de estos ingredientes.
5. Combina ambos conjuntos sin duplicados mediante `np.union1d`.
6. Aplica los filtros de categoría, similitud e ingredientes faltantes.
7. Calcula la puntuación híbrida de las recetas candidatas.
8. Selecciona las recomendaciones finales mediante una estrategia equilibrada.

De esta forma, se conserva la lógica original del recomendador y se amplía su capacidad para considerar información contextual.

#### Diversificación de recomendaciones

Priorizar exclusivamente las recetas con ingredientes urgentes puede reducir la variedad de resultados y excluir recetas con una cobertura de ingredientes elevada.

Por este motivo, se incorpora una estrategia de selección equilibrada:

| Tipo de recomendación      | Proporción objetivo |
| -------------------------- | ------------------: |
| ♻️ Recetas antidesperdicio |                60 % |
| 🍽️ Recetas estándar        |                40 % |

Las recetas antidesperdicio se ordenan mediante la puntuación híbrida que incorpora la urgencia.

Las recetas estándar se ordenan mediante la puntuación original basada en cobertura y similitud coseno.

Por ejemplo, cuando el usuario solicita cinco recomendaciones y existen suficientes candidatas de ambos tipos:

- Tres recetas aprovechan ingredientes próximos a caducar.
- Dos recetas se seleccionan según el algoritmo estándar.

Si no existen suficientes recetas de alguno de los grupos, las posiciones restantes se completan con las mejores recetas disponibles del otro grupo.

La distribución se adapta al número de recomendaciones solicitado, aplicando un redondeo hacia arriba al número objetivo de recetas urgentes.

```mermaid
flowchart TD
    I["Inventario del usuario"] --> E["Identificar ingredientes disponibles y urgentes"]
    E --> T["TF-IDF + similitud coseno"]
    T --> P["Selección de hasta 400 candidatas"]
    E --> U["Recetas con ingredientes urgentes"]
    P --> C["Unión de candidatas"]
    U --> C
    C --> F["Filtros de categoría e ingredientes faltantes"]
    F --> S["Cálculo de puntuaciones"]
    S --> A["Recetas antidesperdicio"]
    S --> B["Recetas estándar"]
    A -->|60% objetivo| R["Recomendaciones finales"]
    B -->|40% objetivo| R
```

Esta ampliación permite combinar relevancia, disponibilidad de ingredientes, sostenibilidad y diversidad de resultados.

### Optimización mediante caché

El motor de recomendación utiliza una caché TTL para evitar repetir cálculos cuando se realizan consultas equivalentes.

La caché original tiene una duración de 60 segundos y una capacidad máxima de 256 entradas.

La ampliación del recomendador incorpora la información de urgencia a la identificación de las consultas almacenadas, evitando reutilizar recomendaciones que correspondan a otro contexto de caducidad.

Además, Streamlit invalida las recomendaciones mostradas cuando el usuario modifica su inventario o cambia los parámetros de búsqueda.

## 📅 Gestión inteligente de caducidad

La gestión de caducidad amplía el módulo **Mi Nevera** mediante un sistema de seguimiento de las fechas introducidas por el usuario.

### Funcionalidades

- Registro opcional de la fecha de caducidad al añadir un ingrediente.
- Edición de fechas de caducidad existentes.
- Posibilidad de eliminar una fecha registrada.
- Cálculo automático de los días restantes.
- Clasificación visual según el estado de caducidad.
- Alertas sobre alimentos caducados o próximos a caducar.
- Indicadores del estado general del inventario.
- Filtrado de ingredientes por estado.
- Ordenación automática por fecha de caducidad.
- Persistencia de las fechas en SQLite.
- Integración con el recomendador antidesperdicio.

### Clasificación de alimentos

| Estado                  | Días restantes               |
| ----------------------- | ---------------------------- |
| 🔴 Caducado             | Fecha anterior al día actual |
| 🔴 Caduca hoy           | 0 días                       |
| 🟠 Caducidad inminente  | Entre 1 y 3 días             |
| 🟡 Próximo a caducar    | Entre 4 y 7 días             |
| 🟢 Dentro de fecha      | Más de 7 días                |
| ⚪ Sin fecha registrada | Fecha no disponible          |

La clasificación se actualiza automáticamente en función de la fecha actual.

Los alimentos detectados mediante la cámara pueden incorporarse inicialmente sin fecha de caducidad. Posteriormente, el usuario puede introducirla manualmente desde el inventario.

### Indicadores del inventario

La interfaz Streamlit muestra cinco indicadores:

- Total de registros.
- Alimentos dentro de fecha.
- Alimentos próximos a caducar.
- Alimentos caducados.
- Alimentos sin fecha registrada.

Estos indicadores permiten identificar rápidamente los alimentos que requieren atención.

### Persistencia en SQLite

La tabla `fridge_items` incorpora un nuevo campo opcional:

```sql
expiration_date DATE DEFAULT NULL
```

La ampliación incluye una migración de la base de datos existente, permitiendo incorporar el nuevo campo sin eliminar los registros anteriores.

Las fechas se almacenan en formato ISO:

```text
YYYY-MM-DD
```

Los ingredientes que no tienen una fecha registrada mantienen el valor `NULL`.

Los esquemas Pydantic permiten validar las fechas recibidas mediante la API REST.

### Integración con el recomendador

El recomendador desde el inventario excluye los alimentos cuya fecha de caducidad es anterior a la fecha actual.

Los ingredientes próximos a caducar se consideran prioritarios cuando el modo antidesperdicio está activado.

Los ingredientes sin fecha registrada pueden seguir utilizándose en las recomendaciones, pero no reciben prioridad por urgencia.

### Ejemplo de funcionamiento

Supongamos que el usuario dispone del siguiente inventario:

| Ingrediente | Cantidad | Estado               |
| ----------- | -------: | -------------------- |
| Tomate      |        2 | Caduca en 2 días     |
| Leche       |        1 | Caduca en 14 días    |
| Huevos      |        6 | Dentro de fecha      |
| Plátano     |        3 | Sin fecha registrada |
| Lechuga     |        1 | Caducada             |

En este escenario:

1. El sistema identifica el tomate como ingrediente urgente.
2. La lechuga caducada se excluye de los ingredientes disponibles para el recomendador.
3. El algoritmo busca recetas que permitan aprovechar el tomate.
4. Se mantienen también recomendaciones estándar que utilicen otros ingredientes disponibles.
5. El usuario puede elegir entre recetas orientadas al aprovechamiento alimentario y recetas con una cobertura elevada.

### Métricas de las recomendaciones

La interfaz muestra información sobre el funcionamiento del recomendador:

| Métrica                             | Descripción                                                                |
| ----------------------------------- | -------------------------------------------------------------------------- |
| Recetas encontradas                 | Número total de recomendaciones obtenidas                                  |
| Recetas con ingredientes urgentes   | Número de recetas que aprovechan alimentos próximos a caducar              |
| Ingredientes urgentes aprovechables | Número de ingredientes urgentes distintos presentes en las recomendaciones |
| Cobertura                           | Porcentaje de ingredientes disponibles                                     |
| Similitud coseno                    | Relevancia de cada receta respecto al inventario                           |
| Urgencia                            | Puntuación asociada al aprovechamiento de alimentos próximos a caducar     |
| Score final                         | Puntuación calculada por el recomendador                                   |

Estas métricas permiten interpretar las recomendaciones y comprender los criterios utilizados por el sistema.

Las fechas son introducidas por el usuario. La aplicación no determina el estado real de conservación de los alimentos ni garantiza su seguridad alimentaria.

### Datasets

| Dataset                                                                              | Fuente            | Uso                                                                                                  |
| ------------------------------------------------------------------------------------ | ----------------- | ---------------------------------------------------------------------------------------------------- |
| [Community Recipe Dataset](https://zenodo.org/records/4681803)                       | Zenodo            | Recetario en español: 12.641 registros originales y 10.713 recetas tras el procesamiento documentado |
| [Fridge Dataset](https://universe.roboflow.com/practicum-ziryz/fridge-dataset-oi7ld) | Roboflow Universe | Imágenes anotadas de alimentos para detección de objetos                                             |
| [VegeNet](https://zenodo.org/records/7254508)                                        | Zenodo            | Alternativa evaluada y descartada por su limitada cobertura de ingredientes                          |

Zenodo aparece entre las fuentes recomendadas en el enunciado docente. El uso de Roboflow debe confirmarse con la profesora si exige utilizar exclusivamente las fuentes enumeradas.

## 🤖 FridgAI Assistant

El módulo permite consultar recetas mediante lenguaje natural. Se ha diseñado para reutilizar el recomendador existente, sin entrenar un nuevo modelo generativo.

A diferencia de un chatbot convencional, FridgAI Assistant recibe información sobre los ingredientes almacenados en la nevera del usuario y las recetas recuperadas por el sistema de recomendación.

### Funcionamiento

1. El usuario escribe una pregunta en Streamlit mediante `st.chat_input`.
2. El frontend llama al endpoint autenticado `POST /assistant/chat`.
3. FastAPI recupera el inventario del usuario desde SQLite y hasta cinco recetas del recomendador.
4. `backend/assistant.py` construye el contexto con inventario, recetas y mensajes recientes y realiza una petición a la API local de Ollama (`/api/chat`).
5. Llama 3.2 genera una respuesta en español y el frontend muestra el texto, el tiempo de generación y las recetas consultadas.

```mermaid
flowchart TD
    U["Pregunta del usuario"] --> S["Streamlit"]
    S --> B["FastAPI - POST /assistant/chat"]
    B --> I["Inventario SQLite"]
    B --> R["Recomendador TF-IDF"]
    I --> C["Construcción del contexto"]
    R --> C
    C --> O["Ollama - Llama 3.2"]
    O --> B
    B --> S
```

Esta arquitectura es una aproximación básica a la generación aumentada por recuperación (RAG). Las recetas recuperadas sirven de contexto, pero el modelo generativo puede cometer errores.

### Funcionalidades del chatbot

- Consultas sobre los ingredientes disponibles y las recetas recomendadas.
- Explicación de instrucciones y posibles ingredientes faltantes.
- Historial durante la sesión mediante `st.session_state` y `st.chat_message`.
- Botón para iniciar una nueva conversación.
- Limpieza del historial al cerrar sesión.
- Medición del tiempo de generación.
- Visualización de las recetas consultadas.
- Manejo de errores de conexión con Ollama.

### Ejemplos de consultas

- ¿Qué puedo cocinar hoy con los ingredientes de mi nevera?
- ¿Qué recetas puedo preparar sin tener que ir a comprar?
- ¿Qué ingredientes me faltan para preparar esta receta?
- ¿Cómo preparo la primera receta recomendada?
- ¿Cómo puedo aprovechar los alimentos que tengo disponibles?

El historial conversacional no se guarda todavía de forma permanente en SQLite.

La persistencia del inventario y los favoritos se realiza mediante el backend existente.

La incorporación de las fechas de caducidad y de la lógica antidesperdicio al contexto del chatbot constituye una posible ampliación futura.

No debe utilizarse el chatbot como garantía de seguridad alimentaria o de ausencia de alérgenos.

## 🔗 API REST

| Método       | Endpoint                 | Función                                                             |
| ------------ | ------------------------ | ------------------------------------------------------------------- |
| GET          | `/health`                | Estado del servidor                                                 |
| POST         | `/register`              | Registro                                                            |
| POST         | `/token`                 | Autenticación                                                       |
| POST         | `/recognize`             | Detección de ingredientes                                           |
| GET / POST   | `/fridge/items`          | Consulta y alta de ingredientes con caducidad opcional              |
| PUT / DELETE | `/fridge/items/{id}`     | Edición de ingredientes, cantidades y caducidad; eliminación        |
| POST         | `/recommend`             | Recomendación personalizada                                         |
| GET          | `/recommend/from-fridge` | Recomendación desde el inventario con modo antidesperdicio opcional |
| GET          | `/recipes/{id}`          | Detalle de receta                                                   |
| GET / POST   | `/favorites`             | Consulta y alta de favoritos                                        |
| DELETE       | `/favorites/{id}`        | Eliminación de favoritos                                            |
| GET          | `/categories`            | Categorías culinarias                                               |
| GET          | `/ml/metrics`            | Métricas ML                                                         |
| GET          | `/scans/recent`          | Historial de escaneos                                               |
| POST         | `/assistant/chat`        | Endpoint del chatbot                                                |

### Ejemplo de alta de ingrediente con fecha de caducidad

El endpoint requiere autenticación mediante JWT.

```http
POST /fridge/items
```

```json
{
  "ingredient_es": "tomate",
  "source": "manual",
  "quantity": 2,
  "expiration_date": "2026-12-10"
}
```

La fecha de caducidad es opcional.

Para añadir un ingrediente sin fecha registrada:

```json
{
  "ingredient_es": "cebolla",
  "source": "manual",
  "quantity": 1,
  "expiration_date": null
}
```

### Ejemplo de actualización de caducidad

```http
PUT /fridge/items/{id}
```

```json
{
  "quantity": 3,
  "expiration_date": "2026-12-15"
}
```

### Ejemplo de recomendación estándar

```http
GET /recommend/from-fridge?max_missing=3&top_k=5&prioritize_expiration=false
```

### Ejemplo de recomendación antidesperdicio

```http
GET /recommend/from-fridge?max_missing=3&top_k=5&prioritize_expiration=true
```

| Parámetro               | Descripción                             |
| ----------------------- | --------------------------------------- |
| `max_missing`           | Número máximo de ingredientes faltantes |
| `top_k`                 | Número de recomendaciones solicitadas   |
| `category`              | Categoría culinaria opcional            |
| `prioritize_expiration` | Activación del modo antidesperdicio     |

Las recomendaciones incorporan información adicional mediante los campos:

- `urgent_ingredients`: ingredientes urgentes aprovechados por la receta.
- `urgency_score`: puntuación de urgencia.

### Ejemplo de petición al chatbot

El endpoint requiere autenticación mediante JWT.

```json
{
  "messages": [
    {
      "role": "user",
      "content": "¿Qué puedo cocinar con lo que tengo en mi nevera?"
    }
  ]
}
```

La documentación interactiva de todos los endpoints está disponible en:

**http://127.0.0.1:8000/docs**

## 📊 Interfaz Streamlit y requisitos docentes

La interfaz de Streamlit incorpora elementos interactivos orientados tanto al usuario final como al análisis de los modelos de Machine Learning.

| Elemento                 | Justificación                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Visualización de datos   | Dashboard de métricas, gráficos y matrices de confusión                                                        |
| Widgets                  | Captura de imágenes, filtros, formularios, botones y entrada de chat                                           |
| Gestión temporal         | Selección y edición de fechas mediante `st.date_input`                                                         |
| Indicadores              | Visualización del estado del inventario mediante `st.metric`                                                   |
| Alertas                  | Avisos mediante `st.warning`, `st.error`, `st.success` y `st.info`                                             |
| Recomendación contextual | Activación del modo antidesperdicio mediante `st.toggle`                                                       |
| Chatbot                  | Asistente culinario contextualizado con el inventario                                                          |
| Estado de sesión         | Mantener autenticación, historial y recomendaciones durante la interacción                                     |
| Caché                    | Evitar recálculos mediante caché TTL en backend; caché de datos públicos en Streamlit prevista o por verificar |
| Persistencia             | Inventario, fechas de caducidad y favoritos almacenados en SQLite entre sesiones                               |

### Validación funcional

La ampliación de gestión de caducidad y recomendación antidesperdicio se ha comprobado mediante Swagger UI y la interfaz Streamlit.

Las pruebas realizadas durante el desarrollo permiten comprobar:

- Comunicación entre Streamlit y FastAPI.
- Registro y actualización de fechas de caducidad.
- Visualización de alimentos próximos a caducar.
- Generación de recomendaciones desde el inventario.
- Activación y desactivación del modo antidesperdicio.
- Priorización de recetas que contienen ingredientes urgentes.
- Diversificación de recomendaciones urgentes y estándar.

La evaluación experimental sistemática del rendimiento de ambos recomendadores queda como posible ampliación.

## 🔐 Seguridad y persistencia

El sistema utiliza autenticación mediante JWT para identificar al usuario en las peticiones al backend.

Las contraseñas se almacenan mediante hashing con bcrypt.

Cada usuario dispone de su propio inventario y colección de recetas favoritas.

La base de datos SQLite permite almacenar:

- Usuarios registrados.
- Ingredientes del inventario.
- Cantidades y origen de los ingredientes.
- Fechas de caducidad.
- Recetas favoritas.
- Historial de escaneos.

Los esquemas Pydantic permiten validar los datos recibidos mediante los endpoints REST.

El historial conversacional se mantiene durante la sesión de Streamlit y no se almacena permanentemente en la base de datos.

## 🌱 Sostenibilidad y reducción del desperdicio alimentario

FridgAI incorpora la sostenibilidad como un criterio adicional dentro del sistema de recomendación.

El objetivo no es únicamente sugerir recetas relevantes, sino facilitar el aprovechamiento de los ingredientes disponibles antes de que alcancen su fecha de caducidad.

La combinación de gestión de inventario, alertas temporales y recomendación contextual permite:

- Mejorar la visibilidad de los alimentos almacenados.
- Identificar productos que requieren un consumo prioritario.
- Favorecer el aprovechamiento de ingredientes disponibles.
- Reducir la necesidad potencial de comprar ingredientes adicionales.
- Mantener una oferta variada de recetas.
- Facilitar la planificación de las comidas.

El sistema mide el potencial de aprovechamiento alimentario mediante las recomendaciones generadas. La reducción efectiva del desperdicio requeriría una evaluación con datos de consumo de usuarios reales.

## 👥 Trabajo en equipo

Para colaborar en el proyecto:

1. Clona el repositorio y prepara el entorno.
2. Crea una rama para desarrollar tus cambios.
3. Revisa y prueba las modificaciones.
4. Realiza commits descriptivos y sube la rama a GitHub.
5. Abre una Pull Request para revisar e integrar los cambios.

Ejemplo:

```bash
git switch -c feature/nueva-funcionalidad
git status
git add <archivos-modificados>
git commit -m "feat: añadir nueva funcionalidad"
git push -u origin feature/nueva-funcionalidad
```

**Buenas prácticas:**

- No subir entornos virtuales (`.venv`, `.venv-1`).
- No subir la carpeta `node_modules`.
- No subir el proyecto de Unity (`FridgAI_AR`), ya que ocupa más de 100 MB y supera el límite de GitHub.
- No subir bases de datos locales con datos personales.
- No subir contraseñas ni archivos `.env` con secretos.
- Mantener actualizado `requirements.txt`.
- Utilizar Git LFS para los archivos grandes correspondientes.
- Revisar los cambios antes de integrarlos en `main`.

## 🔧 Solución de problemas

### Error `Filename too long` al clonar (Windows)

Habilita las rutas largas para Git antes de clonar:

```powershell
git config --global core.longpaths true
```

### El frontend no conecta con FastAPI

Comprueba que Uvicorn está ejecutándose en el puerto 8000 y que ha terminado de cargar los modelos.

Abre:

http://127.0.0.1:8000/health

Si el servidor no responde, revisa los mensajes de la terminal del backend.

### Error `KeyboardInterrupt` durante el arranque

Este mensaje indica que el proceso ha sido interrumpido.

Reinicia Uvicorn sin el parámetro `--reload` y deja que complete el arranque:

```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

### Error `No module named python`

Comprueba que los comandos de instalación utilizan la sintaxis correcta:

```bash
python -m pip install -r requirements.txt
```

No utilizar `python -m python -m pip`.

### Entornos virtuales duplicados

Activar el entorno virtual `.venv` y comprobar el intérprete de Python.

En macOS:

```bash
which python
```

En Windows:

```powershell
Get-Command python
```

### Faltan librerías Python

Comprueba que el entorno virtual está activado y ejecuta:

```bash
python -m pip install -r requirements.txt
```

### No aparecen los archivos grandes del dataset

Ejecuta desde el repositorio:

```bash
git lfs pull
```

### Error `npm: command not found`

Instala Node.js y npm antes de ejecutar el frontend React.

### Ollama no responde

Comprueba que Ollama está abierto o ejecuta:

```bash
ollama serve
```

Comprueba los modelos instalados:

```bash
ollama list
```

### No se encuentra el modelo Llama 3.2

Descarga el modelo:

```bash
ollama pull llama3.2
```

### El puerto 11434 está ocupado

Es posible que Ollama ya esté ejecutándose.

Comprueba si responde su API:

http://127.0.0.1:11434/api/tags

### El chatbot tarda en responder

La primera consulta puede requerir cargar el modelo generativo en memoria.

Comprueba que Ollama está funcionando correctamente y revisa los tiempos de espera configurados en el backend y el frontend.

### No aparecen recetas con ingredientes urgentes

Comprueba que:

- Los ingredientes tienen una fecha de caducidad registrada.
- La fecha se encuentra dentro del intervalo de urgencia.
- El ingrediente no está caducado.
- El modo antidesperdicio está activado.
- El filtro de categoría permite encontrar recetas compatibles.
- El número máximo de ingredientes faltantes no es demasiado restrictivo.

Si es necesario, aumenta el número máximo de ingredientes faltantes y vuelve a realizar la búsqueda.

### Las recomendaciones no se actualizan

Comprueba que has guardado los cambios del inventario y pulsa nuevamente el botón **Buscar recetas**.

Si se han realizado modificaciones en el código del recomendador, reinicia FastAPI para recargar el motor y vaciar la caché.

### No aparecen los campos de caducidad

Comprueba que el backend y Streamlit utilizan las versiones actualizadas de los archivos:

```text
backend/database.py
backend/schemas.py
backend/main.py
backend/ml_engine.py
frontend/app.py
```

Reinicia FastAPI para ejecutar la inicialización y migración de la base de datos.

No es necesario eliminar la base de datos existente para incorporar el campo de caducidad.

## 📌 Estado del proyecto

- ✅ Repositorio GitHub disponible.
- ✅ Preparación, entrenamiento y evaluación de los modelos documentados.
- ✅ Reconocimiento visual de ingredientes.
- ✅ Recomendador de recetas desarrollado.
- ✅ Backend FastAPI desarrollado.
- ✅ Autenticación mediante JWT.
- ✅ Inventario y favoritos con persistencia SQLite implementados.
- ✅ Frontend React/Vite disponible.
- ✅ Frontend Streamlit disponible.
- ✅ Ejecución y comunicación entre Streamlit y FastAPI comprobadas.
- ✅ Gestión de fechas de caducidad.
- ✅ Migración de la base de datos para incorporar fechas de caducidad.
- ✅ Alertas automáticas e indicadores del inventario.
- ✅ Filtrado y ordenación por estado de caducidad.
- ✅ Recomendador contextual antidesperdicio.
- ✅ Incorporación de la urgencia de consumo al algoritmo de recomendación.
- ✅ Diversificación adaptable de recomendaciones mediante distribución 60/40.
- ✅ Conservación del modo de recomendación original.
- ✅ Pruebas funcionales de caducidad y recomendación mediante Swagger y Streamlit.
- 🔄 Chatbot contextualizado con Ollama: pendiente de validación completa.
- 🔄 Validación funcional completa de los módulos.
- 🔄 Evaluación del rendimiento del chatbot.
- 🔄 Integración de realidad aumentada mediante Unity y Vuforia: estado final pendiente de confirmar.

## 🔮 Posibles ampliaciones futuras

- Evaluación experimental comparativa del recomendador estándar y antidesperdicio.
- Incorporación de métricas de aprovechamiento alimentario al Dashboard ML.
- Optimización experimental de los pesos del recomendador.
- Evaluación de diferentes distribuciones de recetas urgentes y estándar.
- Incorporación de la información de caducidad al chatbot.
- Integración de las nuevas funcionalidades en React.
- Generación automática de listas de la compra.
- Planificación semanal de comidas.
- Personalización según preferencias alimentarias.
- Ampliación del vocabulario canónico de ingredientes.
- Persistencia del historial conversacional.

---

<div align="center">

### 🧊 FridgAI

**Inteligencia artificial aplicada a una nevera más inteligente y sostenible.**

_Detecta · Organiza · Aprovecha · Cocina_

Desarrollado como proyecto colaborativo de Machine Learning y realidad aumentada.

</div>