const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasks = document.getElementById("tasks");

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;
  tasks.append(li);

  taskInput.value = "";
});

tasks.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  li.remove();
});

// e.target is the element we clicked
// while e.currentTarget is the element the listener is attached to