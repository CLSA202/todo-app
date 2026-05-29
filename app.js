/**
 * TaskFlow — Interactive Todo App
 * State is persisted in localStorage under the key "taskflow_todos".
 * The app is evaluated by Playwright; all interactive elements use
 * plain semantic HTML selectors (input[type='text'], button, ul, li).
 */

const STORAGE_KEY = 'taskflow_todos';

// ─── State ────────────────────────────────────────────────────
let todos = load();
let filter = 'all'; // 'all' | 'active' | 'completed'

// ─── DOM refs ─────────────────────────────────────────────────
const form          = document.getElementById('todo-form');
const input         = document.getElementById('todo-input');
const list          = document.getElementById('todo-list');
const emptyState    = document.getElementById('empty-state');
const statsText     = document.getElementById('stats-text');
const filterBtns    = document.querySelectorAll('.filter-btn');
const clearBtn      = document.getElementById('clear-completed-btn');

// ─── Persistence ──────────────────────────────────────────────
function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// ─── CRUD ─────────────────────────────────────────────────────
function addTodo(text) {
  const todo = {
    id: Date.now().toString(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos.unshift(todo);
  save();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    save();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
  render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  save();
  render();
}

// ─── Derived view ─────────────────────────────────────────────
function filtered() {
  if (filter === 'active')    return todos.filter(t => !t.completed);
  if (filter === 'completed') return todos.filter(t =>  t.completed);
  return todos;
}

// ─── Render ───────────────────────────────────────────────────
function render() {
  const visible = filtered();

  // Stats
  const total     = todos.length;
  const active    = todos.filter(t => !t.completed).length;
  const completed = total - active;
  statsText.textContent =
    `${total} task${total !== 1 ? 's' : ''} · ${active} active · ${completed} done`;

  // List
  list.innerHTML = '';

  if (visible.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    visible.forEach(todo => {
      const li = document.createElement('li');
      li.dataset.id = todo.id;
      if (todo.completed) li.classList.add('completed');

      // Checkbox
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = todo.completed;
      cb.setAttribute('aria-label', `Mark "${todo.text}" as ${todo.completed ? 'active' : 'complete'}`);
      cb.addEventListener('change', () => toggleTodo(todo.id));

      // Label
      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = todo.text;

      // Delete
      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.textContent = '×';
      del.setAttribute('aria-label', `Delete "${todo.text}"`);
      del.addEventListener('click', () => deleteTodo(todo.id));

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  // Filter button states
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  // Clear button visibility
  const hasCompleted = todos.some(t => t.completed);
  clearBtn.style.opacity = hasCompleted ? '1' : '0.35';
  clearBtn.disabled = !hasCompleted;
}

// ─── Event Listeners ──────────────────────────────────────────
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = '';
  input.focus();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    render();
  });
});

clearBtn.addEventListener('click', clearCompleted);

// ─── Init ─────────────────────────────────────────────────────
render();
