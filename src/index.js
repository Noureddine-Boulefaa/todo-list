// src/index.js
import "./style.css";
import { Todo } from "./Todo.js";
import { Project } from "./Project.js";
import { PubSub } from "./PubSub.js";
import { StorageModule } from "./Storage.js";
import { DOMController } from "./DOMController.js";

let activeProjectId = null;
let editTodoId = null; // 💡 Tracks which todo item is currently being edited
let projects = [];

StorageModule.init();

function bootstrapApp() {
    const rawData = StorageModule.loadFromLocalStorage();
    
    if (rawData.length > 0) {
        projects = rawData.map(rawProject => {
            const project = new Project(rawProject.name);
            project.id = rawProject.id;
            rawProject.Todos.forEach(rawTodo => {
                const todo = new Todo(rawTodo.title, rawTodo.description, rawTodo.dueDate, rawTodo.priority);
                todo.id = rawTodo.id;
                todo.isComplete = rawTodo.isComplete;
                project.addTodo(todo);
            });
            return project;
        });
        activeProjectId = projects[0].id;
    } else {
        const defaultProject = new Project("Main Project");
        defaultProject.addTodo(new Todo("Physics Study", "Solve ONEFD textbook exercises", "2026-06-15", "High"));
        projects.push(defaultProject);
        activeProjectId = defaultProject.id;
        PubSub.publish("projectsUpdated", projects);
    }

    DOMController.init();
}

bootstrapApp();

// --- PROJECT ACTIONS ---
PubSub.subscribe("ui-addProject", (projectName) => {
    const newProject = new Project(projectName);
    projects.push(newProject);
    activeProjectId = newProject.id; 
    PubSub.publish("projectsUpdated", projects); 
});

PubSub.subscribe("ui-deleteProject", (projectId) => {
    projects = projects.filter(p => p.id !== projectId);
    if (activeProjectId === projectId) {
        activeProjectId = projects.length > 0 ? projects[0].id : null;
    }
    PubSub.publish("projectsUpdated", projects);
});

// 💡 New: Rename existing Project title controller core logic
PubSub.subscribe("ui-updateProject", ({ projectId, newName }) => {
    const project = projects.find(p => p.id === projectId);
    if (project && newName) {
        project.name = newName;
        PubSub.publish("projectsUpdated", projects);
    }
});

PubSub.subscribe("ui-selectProject", (projectId) => {
    activeProjectId = projectId;
    PubSub.publish("projectsUpdated", projects);
});

PubSub.subscribe("projectsUpdated", () => {
    DOMController.renderProjects();
    DOMController.renderTodos();
});

// --- TODO ACTIONS ---
// Modified: Handles both structural instantiation AND inline value modifications updating
PubSub.subscribe("ui-addTodo", (todoData) => {
    const currentProject = projects.find(p => p.id === activeProjectId);
    if (!currentProject) return;

    if (editTodoId) {
        // 💡 Mode A: We are in EDIT mode, find existing item and alter details directly
        const todo = currentProject.Todos.find(t => t.id === editTodoId);
        if (todo) {
            todo.title = todoData.title;
            todo.description = todoData.description;
            todo.dueDate = todoData.dueDate;
            todo.priority = todoData.priority;
        }
        editTodoId = null; // Clear state pointer back to defaults
    } else {
        // Mode B: We are in CREATE mode, build a fresh task entity asset
        const newTodo = new Todo(todoData.title, todoData.description, todoData.dueDate, todoData.priority);
        currentProject.addTodo(newTodo);
    }
    
    PubSub.publish("projectsUpdated", projects);
});

// 💡 New: Set reference state active to allow UI layer extraction
PubSub.subscribe("ui-setEditTodoId", (todoId) => {
    editTodoId = todoId;
});

PubSub.subscribe("ui-toggleTodoStatus", (todoId) => {
    const currentProject = projects.find(p => p.id === activeProjectId);
    if (currentProject) {
        currentProject.toggleTodoStatus(todoId); 
        PubSub.publish("projectsUpdated", projects); 
    }
});

PubSub.subscribe("ui-deleteTodo", (todoId) => {
    const currentProject = projects.find(p => p.id === activeProjectId);
    if (currentProject) {
        currentProject.deleteTodoById(todoId); 
        PubSub.publish("projectsUpdated", projects); 
    }
});

export { projects, activeProjectId };