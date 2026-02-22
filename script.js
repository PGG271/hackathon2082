// ---------------------------
// Section References
// ---------------------------
const loginSection = document.getElementById('loginSection');
const addTaskSection = document.getElementById('addTaskSection');
const dashboardSection = document.getElementById('dashboardSection');

const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

const taskTitleInput = document.getElementById('taskTitle');
const urgencyButtonsContainer = document.getElementById('urgencyButtons');
const impactDescInput = document.getElementById('impactDesc');
const costInput = document.getElementById('costInput');

const submitTaskBtn = document.getElementById('submitTask');
const goToDashboardBtn = document.getElementById('goToDashboard');
const addNewTaskBtn = document.getElementById('addNewTask');
const taskList = document.getElementById('taskList');

// ---------------------------
// Global Variables
// ---------------------------
let tasks = [];
let selectedUrgency = 1;

// ---------------------------
// Helper Functions
// ---------------------------
function showSection(section) {
  loginSection.style.display = 'none';
  addTaskSection.style.display = 'none';
  dashboardSection.style.display = 'none';
  section.style.display = 'block';
}

function createButtons(container) {
  for (let i = 1; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.classList.add('number-btn');
    if (i === 1) btn.classList.add('active');

    btn.addEventListener('click', () => {
      container.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedUrgency = i;
    });

    container.appendChild(btn);
  }
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.sort((a,b) => b.date - a.date);
  tasks.forEach((task, index) => {
    const card = document.createElement('div');
    card.classList.add('task-card');

    if (task.score >= 20) card.classList.add('high');
    else if (task.score >= 12) card.classList.add('medium');
    else card.classList.add('low');

    card.innerHTML = `
      <h3>${task.title}</h3>
      <p>Urgency: ${task.urgency} | Cost: ${task.cost}</p>
      <p>Impact: ${task.impact}</p>
      <p>Score: ${task.score} | Date: ${task.date.toLocaleString()}</p>
      <button class="deleteBtn">Delete</button>
    `;

    card.querySelector('.deleteBtn').addEventListener('click', () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    taskList.appendChild(card);
  });
}

// ---------------------------
// Initial Setup
// ---------------------------
createButtons(urgencyButtonsContainer);

// ---------------------------
// Event Listeners
// ---------------------------

// Login
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  if(usernameInput.value.trim() === 'admin' && passwordInput.value.trim() === '1234'){
    showSection(addTaskSection);
    loginForm.reset();
  } else {
    alert('Invalid username or password. Try admin / 1234');
  }
});

// Submit Task
submitTaskBtn.addEventListener('click', () => {
  const title = taskTitleInput.value.trim();
  const impact = impactDescInput.value.trim();
  const cost = Number(costInput.value);

  if(!title){
    alert('Please enter task title');
    return;
  }

  const score = (selectedUrgency * 2) + (impact.length * 1) - (cost * 1);

  tasks.push({
    title,
    urgency: selectedUrgency,
    impact,
    cost,
    score,
    date: new Date()
  });

  // Reset inputs
  taskTitleInput.value = '';
  impactDescInput.value = '';
  costInput.value = 1;
  selectedUrgency = 1;
  urgencyButtonsContainer.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  urgencyButtonsContainer.querySelector('button').classList.add('active');

  alert('Task added successfully!');
});

// Go to Dashboard
goToDashboardBtn.addEventListener('click', () => {
  renderTasks();
  showSection(dashboardSection);
});

// Back to Add Task
addNewTaskBtn.addEventListener('click', () => {
  showSection(addTaskSection);
});
