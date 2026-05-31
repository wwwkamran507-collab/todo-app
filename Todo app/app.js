 // app.js
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('addbutton');
const todoList = document.getElementById('todo-list');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const deleteSingleBtn = document.getElementById('deletesinglebutton');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Page load pe todos show karo
window.addEventListener('DOMContentLoaded', renderTodos);

// Add todo
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});

function addTodo() {
  const text = todoInput.value.trim();
  if (text === '') {
    alert('Please kuch likho pehle!');
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.push(newTodo);
  saveAndRender();
  todoInput.value = '';
  todoInput.focus();
}

// Render function
function renderTodos() {
  todoList.innerHTML = '';
  
  if (todos.length === 0) {
    todoList.innerHTML = '<li style="justify-content:center; color:gray;">Koi task nahi hai abhi</li>';
    return;
  }

  todos.forEach(todo => {
    const li = document.createElement('li');
    if (todo.completed) {
      li.style.textDecoration = 'line-through';
      li.style.opacity = '0.6';
    }
    
    li.innerHTML = `
      <span class="todo-text">${todo.text}</span>
      <div>
        <span class="edit-btn"><i class="fa-solid fa-pen-to-square"></i></span>
        <span class="delete-btn"><i class="fa-solid fa-trash"></i></span>
      </div>
    `;
    
    // Complete toggle - text pe click karo
    li.querySelector('.todo-text').addEventListener('click', () => toggleComplete(todo.id));
    
    // Edit
    li.querySelector('.edit-btn').addEventListener('click', () => editTodo(todo.id));
    
    // Delete
    li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));
    
    todoList.appendChild(li);
  });
}

// Complete toggle
function toggleComplete(id) {
  todos = todos.map(todo => 
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveAndRender();
}

// Edit todo
function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  const newText = prompt('Task edit karo:', todo.text);
  
  if (newText !== null && newText.trim() !== '') {
    todos = todos.map(t => 
      t.id === id ? { ...t, text: newText.trim() } : t
    );
    saveAndRender();
  }
}

// Delete single todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveAndRender();
}

// Delete single button - last wala delete karega
deleteSingleBtn.addEventListener('click', () => {
  if (todos.length === 0) {
    alert('Delete karne ke liye koi task nahi hai');
    return;
  }
  todos.pop();
  saveAndRender();
});

// Delete all
deleteAllBtn.addEventListener('click', () => {
  if (todos.length === 0) return;
  
  if (confirm('Saare todos delete karne hain?')) {
    todos = [];
    saveAndRender();
  }
});

// LocalStorage me save + render
function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}
























