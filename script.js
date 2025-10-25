const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');
const clearCompletedBtn = document.getElementById('clearCompleted');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});
clearCompletedBtn.addEventListener('click', clearCompleted);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return alert('Please enter a task!');

  const li = document.createElement('li');
  li.textContent = taskText;

  li.addEventListener('click', () => {
    li.classList.toggle('done');
    updateCounts();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    updateCounts();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = '';

  updateCounts();
}

function updateCounts() {
  const tasks = document.querySelectorAll('#taskList li');
  let active = 0, completed = 0;
  tasks.forEach(task => {
    if (task.classList.contains('done')) completed++;
    else active++;
  });
  activeCount.textContent = `Active: ${active}`;
  completedCount.textContent = `Completed: ${completed}`;
}

function clearCompleted() {
  const completedTasks = document.querySelectorAll('#taskList li.done');
  completedTasks.forEach(task => task.remove());
  updateCounts();
}
