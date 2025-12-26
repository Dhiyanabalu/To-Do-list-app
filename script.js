// Get DOM elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const saveBtn = document.getElementById('saveBtn');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Display tasks on page
function renderTasks() {
  taskList.innerHTML = ''; // Clear current list

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;

    if (task.completed) li.classList.add('completed'); // Mark done tasks

    // Toggle completed status
    li.addEventListener('click', () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Don't toggle complete
      tasks.splice(index, 1); // Remove task
      saveTasks();
      renderTasks();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

// Add new task
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (!taskText) return alert('Please enter a task');

  tasks.push({ text: taskText, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = ''; // Clear input
});

// Clear all tasks
clearBtn.addEventListener('click', () => {
  tasks = [];
  saveTasks();
  renderTasks();
});

// Save tasks manually
saveBtn.addEventListener('click', () => {
  saveTasks();
  alert('Tasks saved!');
});

// Initial load
renderTasks();