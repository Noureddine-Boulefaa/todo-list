// src/Project.js
export class Project {
    constructor(name) {
        this.id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
        this.name = name;
        this.Todos = []; 
    }

    addTodo(todo) {
        this.Todos.push(todo);
    }

    deleteTodoById(todoId) {
        this.Todos = this.Todos.filter(todo => todo.id !== todoId);
    }

    toggleTodoStatus(todoId) {
        const todo = this.Todos.find(t => t.id === todoId);
        if (todo) {
            todo.isComplete = !todo.isComplete;
            console.log(`🎯 Todo [${todo.title}]: completion status toggled to ${todo.isComplete}`);
        }
    }

    updateTodoParams(todoId, updatedData) {
        const todo = this.Todos.find(t => t.id === todoId);
        if (todo) {
            if (updatedData.title !== undefined) todo.title = updatedData.title;
            if (updatedData.description !== undefined) todo.description = updatedData.description;
            if (updatedData.dueDate !== undefined) todo.dueDate = updatedData.dueDate;
            if (updatedData.priority !== undefined) todo.priority = updatedData.priority;
        }
    }
}