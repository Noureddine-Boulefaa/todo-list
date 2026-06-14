// src/Storage.js
import { PubSub } from "./PubSub.js";

export const StorageModule = {
    init() {
        PubSub.subscribe("projectsUpdated", (ProjectsList) => {
            this.saveToLocalStorage(ProjectsList);
        });
    },
    
    saveToLocalStorage(Projects) {
        localStorage.setItem("todoProjects", JSON.stringify(Projects));
        console.log("💾 📦 Storage: Data successfully persisted to localStorage.");
    },

    loadFromLocalStorage() {
        const storedProjects = localStorage.getItem("todoProjects");
        
        if (!storedProjects) return []; 
        
        try {
            return JSON.parse(storedProjects);
        } catch (error) {
            console.error("❌ Failed to parse data from LocalStorage:", error);
            return [];
        }
    }
};