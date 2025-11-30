function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Введіть завдання!");
        return;
    }

    const li = document.createElement("li");

    // Галочка
    const checkmark = document.createElement("span");
    checkmark.classList.add("checkmark");
    checkmark.innerHTML = "✔";

    // Текст
    const taskText = document.createElement("span");
    taskText.textContent = text;

    // Поведінка Complete
    checkmark.onclick = function () {
        taskText.classList.toggle("completed-text");
    };

    // Кнопка Remove
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = () => li.remove();

    // Додаємо елементи
    li.appendChild(checkmark);
    li.appendChild(taskText);
    li.appendChild(removeBtn);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

