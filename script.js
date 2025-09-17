function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="deleteTask(this)">Delete</button>
  `;
  
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function toggleComplete(task) {
  task.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
  button.parentElement.remove();
}

// 🌙 Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const themeBtn = document.getElementById("themeToggle");
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
});
