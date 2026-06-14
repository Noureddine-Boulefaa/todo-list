// src/DOMController.js
import { projects, activeProjectId } from "./index.js";
import { PubSub } from "./PubSub.js";

export const DOMController = {
    init() {
        this.renderProjects();
        this.renderTodos(); 
        this.setupEventListeners();
    },

    renderProjects() {
        const projectsListEl = document.getElementById("projects-list");
        if (!projectsListEl) return;
        
        projectsListEl.innerHTML = ""; 

        projects.forEach(project => {
            const li = document.createElement("li");
            li.setAttribute("data-id", project.id);
            
            if (project.id === activeProjectId) {
                li.style.backgroundColor = "#334155";
                li.style.fontWeight = "bold";
            }
            
            const nameSpan = document.createElement("span");
            nameSpan.textContent = project.name;
            li.appendChild(nameSpan);
            
            // Action controls container block
            const actionsDiv = document.createElement("div");
            actionsDiv.style.display = "flex";
            actionsDiv.style.gap = "8px";

            const editBtn = document.createElement("button");
            editBtn.textContent = "✏️";
            editBtn.className = "edit-project-btn";
            editBtn.style.background = "none"; editBtn.style.border = "none"; editBtn.style.cursor = "pointer";

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "❌";
            deleteBtn.className = "delete-project-btn";
            deleteBtn.style.background = "none"; deleteBtn.style.border = "none"; deleteBtn.style.cursor = "pointer";
            
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);
            li.appendChild(actionsDiv);
            projectsListEl.appendChild(li);
        });
    },

    renderTodos() {
        const todosContainer = document.getElementById("todos-container");
        if (!todosContainer) return;
        
        todosContainer.innerHTML = ""; 

        const currentProject = projects.find(p => p.id === activeProjectId);
        if (!currentProject) {
            document.getElementById("current-project-title").textContent = "No Active Project";
            return;
        }

        document.getElementById("current-project-title").textContent = currentProject.name;

        currentProject.Todos.forEach(todo => {
            const todoDiv = document.createElement("div");
            todoDiv.classList.add("todo-card");

            if (todo.isComplete) {
                todoDiv.classList.add("completed"); 
            } else {
                todoDiv.classList.add(`priority-${todo.priority.toLowerCase()}`);
            }

            todoDiv.setAttribute("data-id", todo.id);

            todoDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 15px;">
                    <input type="checkbox" ${todo.isComplete ? "checked" : ""} class="todo-checkbox" style="cursor: pointer;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.1rem;">${todo.title}</h3>
                        <p style="margin: 5px 0 0 0; font-size: 0.85rem; opacity: 0.8;">${todo.description}</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span style="font-family: monospace; font-size: 0.9rem;">${todo.dueDate}</span>
                    <button class="edit-todo-btn" style="background: none; border: none; cursor: pointer; font-size: 1.1rem;">✏️</button>
                    <button class="delete-todo-btn" style="background: none; border: none; cursor: pointer; font-size: 1.1rem;">🗑️</button>
                </div>
            `;

            todosContainer.appendChild(todoDiv);
        });
    },

    setupEventListeners() {
        const addProjectBtn = document.getElementById("add-project-btn");
        const newProjectInput = document.getElementById("new-project-input");
        const todosContainer = document.getElementById("todos-container");
        const projectsList = document.getElementById("projects-list");
        
        const openAddTodoModalBtn = document.getElementById("open-add-todo-modal");
        const todoModal = document.getElementById("todo-modal");
        const closeModalBtn = document.getElementById("close-modal-btn");
        const todoForm = document.getElementById("todo-form");
        const modalTitle = todoModal ? todoModal.querySelector("h2") : null;
        const saveTodoBtn = document.getElementById("save-todo-btn");

        // 1. Create Project
        if (addProjectBtn && newProjectInput) {
            addProjectBtn.addEventListener("click", () => {
                const name = newProjectInput.value.trim();
                if (name) {
                    PubSub.publish("ui-addProject", name);
                    newProjectInput.value = ""; 
                }
            });
        }

        // 2. Project List Delegation (Switch, Delete, and Edit Title)
        if (projectsList) {
            projectsList.addEventListener("click", (e) => {
                const li = e.target.closest("li");
                if (!li) return; 
                const projectId = li.getAttribute("data-id");

                if (e.target.classList.contains("delete-project-btn")) {
                    PubSub.publish("ui-deleteProject", projectId);
                } else if (e.target.classList.contains("edit-project-btn")) {
                    // Prompt native dialogue shortcut to rename target project item safely
                    const oldName = li.querySelector("span").textContent;
                    const newName = prompt("Rename Project Title:", oldName);
                    if (newName && newName.trim()) {
                        PubSub.publish("ui-updateProject", { projectId, newName: newName.trim() });
                    }
                } else {
                    PubSub.publish("ui-selectProject", projectId);
                }
            });
        }

        // 3. Core Todo Container Delegation (Toggle Status, Delete, and Edit Todo)
        if (todosContainer) {
            todosContainer.addEventListener("click", (e) => {
                const todoCard = e.target.closest(".todo-card");
                if (!todoCard) return;
                const todoId = todoCard.getAttribute("data-id");

                if (e.target.classList.contains("todo-checkbox")) {
                    PubSub.publish("ui-toggleTodoStatus", todoId);
                }

                if (e.target.classList.contains("delete-todo-btn")) {
                    PubSub.publish("ui-deleteTodo", todoId);
                }

                // 💡 Extract internal variables back into the open form inputs fields
                if (e.target.classList.contains("edit-todo-btn")) {
                    const currentProject = projects.find(p => p.id === activeProjectId);
                    const todoToEdit = currentProject?.Todos.find(t => t.id === todoId);

                    if (todoToEdit) {
                        PubSub.publish("ui-setEditTodoId", todoId); // Tell logic layer we are editing

                        // Populate input values
                        document.getElementById("todo-title").value = todoToEdit.title;
                        document.getElementById("todo-desc").value = todoToEdit.description;
                        document.getElementById("todo-date").value = todoToEdit.dueDate === "No Date" ? "" : todoToEdit.dueDate;
                        document.getElementById("todo-priority").value = todoToEdit.priority;

                        // Switch Modal interface appearance text configurations
                        modalTitle.textContent = "Edit Task Details";
                        saveTodoBtn.textContent = "Update Task";
                        todoModal.style.display = "flex";
                    }
                }
            });
        }

        // 4. Modal Open/Close handling reset configurations
        if (openAddTodoModalBtn && todoModal && closeModalBtn) {
            openAddTodoModalBtn.addEventListener("click", () => {
                PubSub.publish("ui-setEditTodoId", null); // Confirm structural execution mode is CREATE
                modalTitle.textContent = "Create New Task";
                saveTodoBtn.textContent = "Add Task";
                todoModal.style.display = "flex";
            });

            closeModalBtn.addEventListener("click", () => {
                todoModal.style.display = "none";
                todoForm.reset();
            });
        }

        // 5. Submit Handle
        if (todoForm) {
            todoForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const title = document.getElementById("todo-title").value.trim();
                const description = document.getElementById("todo-desc").value.trim();
                const dueDate = document.getElementById("todo-date").value || "No Date";
                const priority = document.getElementById("todo-priority").value;

                if (title) {
                    PubSub.publish("ui-addTodo", { title, description, dueDate, priority });
                    todoModal.style.display = "none";
                    todoForm.reset();
                }
            });
        }
    }
};