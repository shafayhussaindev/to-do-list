const notesContainer = document.getElementById("notesContainer");

const themeBtn = document.getElementById("themeBtn");

const modal = document.getElementById("modal");
const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// =============================
// INITIAL RENDER
// =============================

renderTodos();


loadTheme();
// =============================
// EVENTS
// =============================

addBtn.addEventListener("click", addTodo);

cancelBtn.addEventListener("click", closeModal);

taskInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        addTodo();
    }

});

// Close when clicking outside popup
modal.addEventListener("click", function (e) {

    if (e.target === modal) {
        closeModal();
    }

});

// =============================
// ADD TODO
// =============================

function addTodo() {

    const text = taskInput.value.trim();

    if (text === "") return;

    todos.push({

        id: Date.now(),

        text: text

    });

    saveTodos();

    renderTodos();

    closeModal();

}

// =============================
// RENDER
// =============================

function renderTodos() {

    notesContainer.innerHTML = "";

    // Create every sticky note

    todos.forEach(todo => {

        const note = document.createElement("div");

        note.className = "note";

        note.innerHTML = `
            <span>${todo.text}</span>
        `;

        // Double click to delete

        note.addEventListener("dblclick", () => {

            const confirmDelete = confirm("Delete this task?");

            if (!confirmDelete) return;

            todos = todos.filter(item => item.id !== todo.id);

            saveTodos();

            renderTodos();

        });

        notesContainer.appendChild(note);

    });

    // Create ADD NOTE card LAST

    const addNote = document.createElement("div");

    addNote.className = "add-note";

    addNote.innerHTML = `

        <div class="plus">+</div>

        <div class="text">
            Add New Task
        </div>

    `;

    addNote.addEventListener("click", openModal);

    notesContainer.appendChild(addNote);

}

// =============================
// MODAL
// =============================

function openModal() {

    modal.classList.add("active");

    taskInput.value = "";

    taskInput.focus();

}

function closeModal() {

    modal.classList.remove("active");

}

// =============================
// SAVE
// =============================

function saveTodos() {

    localStorage.setItem("todos", JSON.stringify(todos));

}

// =====================
// THEME
// =====================

themeBtn.addEventListener("click", toggleTheme);

function toggleTheme(){

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    themeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

}

function loadTheme(){

    const theme = localStorage.getItem("theme");

    if(theme === "dark"){

        document.body.classList.add("dark");

        themeBtn.textContent = "☀️ Light Mode";

    }else{

        themeBtn.textContent = "🌙 Dark Mode";

    }

}