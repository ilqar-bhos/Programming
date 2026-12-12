const API = "https://jsonplaceholder.typicode.com";
const $ = (id) => document.getElementById(id);

function showTodos(list) {
  $("todos").innerHTML = list.map((t) => `<li>${t.title}</li>`).join("");
}

const saved = JSON.parse(localStorage.getItem("todos"));
if (saved) {
  showTodos(saved);
  $("msg").textContent = `${saved.length} todos loaded from storage`;
}

async function loadTodos() {
  $("msg").textContent = "Loading...";
  try {
    const res = await fetch(`${API}/todos?_limit=5`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    localStorage.setItem("todos", JSON.stringify(data));
    showTodos(data);
    $("msg").textContent = `${data.length} todos loaded`;
  } catch (err) {
    $("msg").textContent = `Error: ${err.message}`;
  }
}

$("load").addEventListener("click", loadTodos);

// fetch() only rejects on a network error (like being offline), not on HTTP error
// statuses like 404 or 500, because the server still sent back an HTTP response.
// That is why we check res.ok and throw an error ourselves.