# 🎓 Generador de Exámenes Tipo Test

Aplicación web interactiva desarrollada con **HTML, CSS y JavaScript** que permite generar exámenes tipo test automáticamente a partir de un fichero JSON.

El sistema está diseñado para practicar preguntas de Kahoot, tests universitarios o cualquier banco de preguntas en formato JSON.

---

# ✨ Características

- ✅ Carga de preguntas desde un fichero JSON
- ✅ Generación aleatoria de preguntas
- ✅ Respuestas mezcladas automáticamente
- ✅ Corrección automática
- ✅ Puntuación final
- ✅ Modo examen completo
- ✅ Interfaz moderna y responsive
- ✅ Funciona completamente offline
- ✅ No necesita servidor
- ✅ Exámenes ilimitados

---

# 📂 Estructura del proyecto

```bash
exam_generator/
│
├── index.html
├── preguntas.json
└── README.md
````

---

# 📄 Formato del JSON

El fichero `preguntas.json` debe seguir esta estructura:

```json
{
  "questions": [
    {
      "question": "¿Qué es un LLM?",
      "options": [
        "Una base de datos",
        "Un modelo de lenguaje",
        "Un compilador",
        "Un sistema operativo"
      ],
      "correct_option": 1,
      "questionType": "singleChoice"
    }
  ]
}
```

## Explicación de los campos

| Campo            | Descripción                     |
| ---------------- | ------------------------------- |
| `question`       | Texto de la pregunta            |
| `options`        | Lista de respuestas posibles    |
| `correct_option` | Índice de la respuesta correcta |
| `questionType`   | Tipo de pregunta                |

---

# 🚀 Cómo usar

## 1. Descargar o copiar el proyecto

Guarda los siguientes archivos:

* `index.html`
* `preguntas.json`

---

## 2. Abrir la aplicación

Haz doble clic en:

```bash
index.html
```

O ábrelo desde el navegador.

---

# 🧪 Modos de examen

## 🚀 Generar Examen

Genera un examen usando el número de preguntas indicado por el usuario.

* Preguntas aleatorias
* Respuestas aleatorias

---

## 📚 Generar con todas las preguntas

Genera un examen usando TODAS las preguntas del JSON.

* Preguntas mezcladas aleatoriamente
* Respuestas mezcladas automáticamente

---

# 📊 Corrección automática

Al finalizar el examen:

* Se muestran respuestas correctas e incorrectas
* Se calcula la puntuación total
* Se muestra el porcentaje de aciertos

---

# 🎨 Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript Vanilla

---

# 📱 Compatibilidad

Compatible con:

* ✅ Google Chrome
* ✅ Microsoft Edge
* ✅ Firefox
* ✅ Opera

---

# 🔒 Funcionamiento offline

La aplicación:

* No necesita internet
* No utiliza backend
* No requiere instalación
* No envía datos externos

Todo funciona localmente en el navegador.

---

# 🧠 Casos de uso

* Exámenes universitarios
* Preparación de tests
* Kahoots educativos
* Autoevaluación
* Simuladores de examen
* Bancos de preguntas

---

# 📈 Posibles mejoras futuras

* Temporizador por examen
* Temporizador por pregunta
* Exportar resultados
* Modo oscuro/claro
* Estadísticas de aciertos
* Sistema de categorías
* Guardado automático
* Ranking de puntuaciones
* Preguntas multi-respuesta
