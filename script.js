const display = document.getElementById("display");
const historyList = document.getElementById("history-list");

function appendValue(value) {
  display.value += value;
}

function clearAll() {
  display.value = "";
}

function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);

    addToHistory(expression, result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function addToHistory(expression, result) {
  const li = document.createElement("li");
  li.textContent = `${expression} = ${result}`;
  historyList.prepend(li);
}

function clearHistory() {
  historyList.innerHTML = "";
}