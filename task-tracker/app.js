const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const remaining = document.querySelector('#remaining');
const clear = document.querySelector('#clear-completed');

let tasks = JSON.parse(localStorage.getItem('focus-board-tasks') || '[]');

function save() {
  localStorage.setItem('focus-board-tasks', JSON.stringify(tasks));
}

function render() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    item.className = task.done ? 'done' : '';
    item.innerHTML = `<input type="checkbox" ${task.done ? 'checked' : ''} aria-label="Complete ${task.title}"><span></span><button aria-label="Delete ${task.title}">✕</button>`;
    item.querySelector('span').textContent = task.title;
    item.querySelector('input').onchange = () => { tasks[index].done = !tasks[index].done; save(); render(); };
    item.querySelector('button').onclick = () => { tasks.splice(index, 1); save(); render(); };
    list.append(item);
  });
  remaining.textContent = tasks.filter(task => !task.done).length;
}

form.onsubmit = event => {
  event.preventDefault();
  tasks.unshift({ title: input.value.trim(), done: false });
  input.value = '';
  save();
  render();
};

clear.onclick = () => { tasks = tasks.filter(task => !task.done); save(); render(); };
render();
