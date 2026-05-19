let originalQuestions = [];
let examQuestions = [];

/**
 * Mezcla aleatoriamente un array
 */
function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

/**
 * Genera examen
 * @param {boolean} useAllQuestions
 */
function generateExam(useAllQuestions = false) {

  const fileInput = document.getElementById("jsonFile");

  if (!fileInput.files.length) {
    alert("Selecciona un fichero JSON");
    return;
  }

  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.onload = function (e) {

    try {

      const data = JSON.parse(e.target.result);

      if (!data.questions || !Array.isArray(data.questions)) {
        alert("Formato JSON incorrecto");
        return;
      }

      originalQuestions = data.questions;

      let numQuestions;

      if (useAllQuestions) {
        numQuestions = originalQuestions.length;
      } else {

        numQuestions = parseInt(
          document.getElementById("numQuestions").value
        );

        if (isNaN(numQuestions) || numQuestions <= 0) {
          alert("Introduce un número válido de preguntas");
          return;
        }

        if (numQuestions > originalQuestions.length) {
          numQuestions = originalQuestions.length;
        }
      }

      // Mezclar preguntas
      const shuffledQuestions = shuffle(originalQuestions);

      // Seleccionar preguntas
      examQuestions = shuffledQuestions
        .slice(0, numQuestions)
        .map(question => {

          // Guardar opciones con índice original
          const optionsWithIndex = question.options.map((option, index) => ({
            option,
            originalIndex: index
          }));

          // Mezclar respuestas
          const shuffledOptions = shuffle(optionsWithIndex);

          // Encontrar nueva respuesta correcta
          const newCorrectIndex = shuffledOptions.findIndex(
            item => item.originalIndex === question.correct_option
          );

          return {
            question: question.question,
            options: shuffledOptions.map(item => item.option),
            correct_option: newCorrectIndex
          };
        });

      renderQuestions();

    } catch (error) {
      console.error(error);
      alert("Error leyendo el JSON");
    }
  };

  reader.readAsText(file);
}

/**
 * Renderizar preguntas
 */
function renderQuestions() {

  const container = document.getElementById("questions");

  container.innerHTML = "";

  document
    .getElementById("examContainer")
    .classList.remove("hidden");

  document.getElementById("questionCounter").innerText =
    `Preguntas: ${examQuestions.length}`;

  examQuestions.forEach((q, questionIndex) => {

    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    const title = document.createElement("h3");

    title.innerHTML = `${questionIndex + 1}. ${q.question}`;

    questionDiv.appendChild(title);

    q.options.forEach((option, optionIndex) => {

      const label = document.createElement("label");

      label.className = "option";

      const input = document.createElement("input");

      input.type = "radio";
      input.name = `question-${questionIndex}`;
      input.value = optionIndex;

      input.style.marginRight = "10px";

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));

      questionDiv.appendChild(label);
    });

    container.appendChild(questionDiv);
  });

  document.getElementById("score").innerHTML = "";
}

/**
 * Corregir examen
 */
function submitExam() {

  let score = 0;

  examQuestions.forEach((question, questionIndex) => {

    const selected = document.querySelector(
      `input[name="question-${questionIndex}"]:checked`
    );

    const inputs = document.querySelectorAll(
      `input[name="question-${questionIndex}"]`
    );

    // Limpiar colores previos
    inputs.forEach(input => {
      input.parentElement.classList.remove("correct");
      input.parentElement.classList.remove("incorrect");
    });

    if (selected) {

      const selectedValue = parseInt(selected.value);

      // Correcta
      if (selectedValue === question.correct_option) {

        score++;

        selected.parentElement.classList.add("correct");

      } else {

        // Incorrecta
        selected.parentElement.classList.add("incorrect");

        // Mostrar correcta
        inputs.forEach(input => {

          if (
            parseInt(input.value) === question.correct_option
          ) {
            input.parentElement.classList.add("correct");
          }
        });
      }

    } else {

      // Si no responde mostrar correcta
      inputs.forEach(input => {

        if (
          parseInt(input.value) === question.correct_option
        ) {
          input.parentElement.classList.add("correct");
        }
      });
    }
  });

  const percentage =
    ((score / examQuestions.length) * 100).toFixed(1);

  document.getElementById("score").innerHTML =
    `📊 Resultado: ${score} / ${examQuestions.length} (${percentage}%)`;

  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
}

/**
 * Reiniciar examen
 */
function resetExam() {

  document.getElementById("questions").innerHTML = "";

  document.getElementById("score").innerHTML = "";

  document
    .getElementById("examContainer")
    .classList.add("hidden");
}