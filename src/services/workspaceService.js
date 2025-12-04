class WorkspaceService {
    constructor() {
        this.WORKSPACES_KEY = 'api_tester_workspaces';
        this.ACTIVE_WORKSPACE_KEY = 'api_tester_active_workspace';
    }

    // Get all workspaces
    getWorkspaces() {
        const data = localStorage.getItem(this.WORKSPACES_KEY);
        const workspaces = data ? JSON.parse(data) : [];

        // Ensure at least one default workspace exists
        if (workspaces.length === 0) {
            const defaultWorkspace = {
                id: 'default',
                name: 'My Workspace',
                description: 'Default workspace',
                createdAt: new Date().toISOString()
            };
            workspaces.push(defaultWorkspace);
            this.saveWorkspaces(workspaces);
        }

        return workspaces;
    }

    // Save workspaces
    saveWorkspaces(workspaces) {
        localStorage.setItem(this.WORKSPACES_KEY, JSON.stringify(workspaces));
    }

    // Get active workspace
    getActiveWorkspace() {
        const activeId = localStorage.getItem(this.ACTIVE_WORKSPACE_KEY);
        const workspaces = this.getWorkspaces();
        return workspaces.find(w => w.id === activeId) || workspaces[0];
    }

    // Set active workspace
    setActiveWorkspace(workspaceId) {
        localStorage.setItem(this.ACTIVE_WORKSPACE_KEY, workspaceId);
    }

    // Create workspace
    createWorkspace(workspace) {
        const workspaces = this.getWorkspaces();
        const newWorkspace = {
            id: Date.now().toString(),
            ...workspace,
            createdAt: new Date().toISOString()
        };
        workspaces.push(newWorkspace);
        this.saveWorkspaces(workspaces);
        return newWorkspace;
    }

    // Update workspace
    updateWorkspace(id, updates) {
        const workspaces = this.getWorkspaces();
        const index = workspaces.findIndex(w => w.id === id);
        if (index !== -1) {
            workspaces[index] = { ...workspaces[index], ...updates };
            this.saveWorkspaces(workspaces);
        }
    }

    // Delete workspace
    deleteWorkspace(id) {
        const workspaces = this.getWorkspaces();
        const filtered = workspaces.filter(w => w.id !== id);

        // Don't allow deleting the last workspace
        if (filtered.length === 0) {
            return false;
        }

        this.saveWorkspaces(filtered);

        // If deleted workspace was active, switch to first workspace
        if (this.getActiveWorkspace().id === id) {
            this.setActiveWorkspace(filtered[0].id);
        }

        return true;
    }
}

export default new WorkspaceService();
