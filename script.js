const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

// Add new todo
todoForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const todoText = todoInput.value.trim();
    if(todoText !== '') {
        const li = document.createElement('li');
        li.innerHTML = `
            ${todoText} <button onclick="deleteTodo(this)">Delete</button>
        `;
        todoList.appendChild(li);
        todoInput.value = '';
    }
});

// Delete todo
function deleteTodo(button) {
    const li = button.parentElement;
    todoList.removeChild(li);
}
