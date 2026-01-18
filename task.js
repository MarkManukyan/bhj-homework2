const taskInput = document.getElementById('task__input');
const tasksList = document.getElementById('tasks__list');
const addButton = document.getElementById('tasks__add');

function addTask() {
    if (taskInput.value === '') return;

    const task = document.createElement('div');
    task.className = 'task';

    const title = document.createElement('div');
    title.className = 'task__title';
    title.textContent = taskInput.value;

    const removeBtn = document.createElement('a');
    removeBtn.className = 'task__remove';
    removeBtn.href = '#';
    removeBtn.textContent = '×';

    removeBtn.addEventListener('click', () => {
        task.remove();
    });

    task.appendChild(title);
    task.appendChild(removeBtn);
    tasksList.appendChild(task);


    taskInput.value = '';
}

addButton.addEventListener('click', (e) => {
    e.preventDefault();
    addTask();
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        addTask();
    }
});
