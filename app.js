
function check(answer) {
  const result = document.getElementById("result");

  if (answer === "b") {
    result.textContent = "✓ To‘g‘ri! Mas'uliyat — to‘g‘ri yozilishi.";
    result.style.color = "green";
  } else {
    result.textContent = "✗ Noto‘g‘ri. Yana bir bor urinib ko‘ring!";
    result.style.color = "red";
  }
}
