const button = document.getElementById("submit");

button.addEventListener("click", checkQuizz);

function checkQuizz() {
  let score = 0;
  const q1 = document.querySelector('input[name="q1"]:checked');

  if (q1 && q1.value == "b") {
    score++;
  }
  const q2 = document.querySelector('input[name="q2"]:checked');

  if (q2 && q2.value == "b") {
    score++;
  }
  const q3 = document.querySelector('input[name="q3"]:checked');

  if (q3 && q3.value == "b") {
    score++;
  }
  const q4 = document.querySelector('input[name="q4"]:checked');

  if (q4 && q4.value == "b") {
    score++;
  }
  const q5 = document.querySelector('input[name="q5"]:checked');

  if (q5 && q5.value == "b") {
    score++;
  }
  alert("Your score is " + score + "/5");
}
