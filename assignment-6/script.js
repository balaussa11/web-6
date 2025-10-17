// Task 0 — First Script
console.log("Name: Balaussa Kulmakhanbet");
console.log("Group: SE-2430");
alert("Hello, JavaScript World!");

// Task 1 — Variables & Operators
const name1 = "Balausa";
const age = 18;
const isStudent = true;
const sum = 10 + 5;
const product = 4 * 3;

console.log("Sum:", sum);
console.log("Product:", product);
console.log("Concatenation:", name1 + " is " + age + " years old.");

document.getElementById("task1Output").innerHTML = `
  <strong>Name:</strong> ${name1}<br>
  <strong>Age:</strong> ${age}<br>
  <strong>Student:</strong> ${isStudent}<br>
  <strong>Sum (10+5):</strong> ${sum}<br>
  <strong>Product (4*3):</strong> ${product}
`;

// Task 2 — Change Paragraph
document.getElementById("changeTextBtn").addEventListener("click", () => {
  document.getElementById("paragraph").textContent = "The text has been changed successfully!";
});

// Task 3 — Change Styles
const box = document.getElementById("colorBox");
document.getElementById("colorBtn").addEventListener("click", () => {
  box.style.backgroundColor = box.style.backgroundColor === "lightgreen" ? "lightgray" : "lightgreen";
});
document.getElementById("fontBtn").addEventListener("click", () => {
  const current = parseInt(getComputedStyle(box).fontSize) || 16;
  box.style.fontSize = (current + 2) + "px";
});

// Task 4 — Create & Remove List Items
document.getElementById("addItemBtn").addEventListener("click", () => {
  const ul = document.getElementById("itemList");
  const li = document.createElement("li");
  li.textContent = "New Item " + (ul.children.length + 1);
  ul.appendChild(li);
});

document.getElementById("removeItemBtn").addEventListener("click", () => {
  const ul = document.getElementById("itemList");
  if (ul.lastElementChild) ul.removeChild(ul.lastElementChild);
});

// Task 5 — Mouse Events
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => hoverBox.style.backgroundColor = "lightcoral");
hoverBox.addEventListener("mouseout", () => hoverBox.style.backgroundColor = "skyblue");

// Task 6 — Keyboard Events
document.getElementById("textInput").addEventListener("keyup", function () {
  document.getElementById("displayText").textContent = this.value;
});

// Task 7 — Calculator
function calculate(operator) {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("calcResult").textContent = "Enter both numbers!";
    return;
  }
  let res;
  switch (operator) {
    case '+': res = n1 + n2; break;
    case '-': res = n1 - n2; break;
    case '*': res = n1 * n2; break;
    case '/': res = n2 === 0 ? "Cannot divide by zero" : n1 / n2; break;
  }
  document.getElementById("calcResult").textContent = res;
}

// Task 8 — To-Do List
let tasks = [];
const STORAGE_KEY = "todo_tasks";

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  tasks = saved ? JSON.parse(saved) : [];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function displayTasks() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = "<li>No tasks yet.</li>";
    return;
  }

  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = t.completed ? "completed" : "";
    li.innerHTML = `
      <div class="title"><strong>${t.title}</strong><br>${t.desc}</div>
      <div>
        <button onclick="toggleTask(${i})">✓</button>
        <button onclick="deleteTask(${i})">✕</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function addTask(title, desc) {
  tasks.push({ title, desc, completed: false });
  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

document.getElementById("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  if (!title || !desc) return;
  addTask(title, desc);
  e.target.reset();
});

document.getElementById("clearAll").addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    tasks = [];
    saveTasks();
    displayTasks();
  }
});

loadTasks();
displayTasks();
