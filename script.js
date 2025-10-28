const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let editingTask = null; // Guarda la tarea que se está editando

// Agregar tarea
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Escribe una tarea primero.");
    return;
  }

  if (editingTask) {
    // Si se está editando una tarea existente
    editingTask.querySelector(".text").textContent = text;
    editingTask = null;
    addTaskBtn.textContent = "Agregar";
  } else {
    // Crear nueva tarea
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => editTask(li));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", () => li.remove());

    actions.append(editBtn, deleteBtn);
    li.append(span, actions);
    taskList.appendChild(li);
  }

  taskInput.value = "";
  taskInput.focus();
});

// Editar tarea
function editTask(li) {
  const text = li.querySelector(".text").textContent;
  taskInput.value = text;
  editingTask = li;
  addTaskBtn.textContent = "Guardar";
  taskInput.focus();
}
