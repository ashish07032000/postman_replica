class StorageService {
    constructor() {
        this.COLLECTIONS_KEY = 'api_tester_collections';
        this.HISTORY_KEY = 'api_tester_history';
        this.ENVIRONMENTS_KEY = 'api_tester_environments';
        this.SETTINGS_KEY = 'api_tester_settings';
    }

    // Collections
    getCollections() {
        const data = localStorage.getItem(this.COLLECTIONS_KEY);
        return data ? JSON.parse(data) : [];
    }

    saveCollections(collections) {
        localStorage.setItem(this.COLLECTIONS_KEY, JSON.stringify(collections));
    }

    addCollection(collection) {
        const collections = this.getCollections();
        collections.push(collection);
        this.saveCollections(collections);
    }

    updateCollection(id, updatedCollection) {
        const collections = this.getCollections();
        const index = collections.findIndex(c => c.id === id);
        if (index !== -1) {
            collections[index] = { ...collections[index], ...updatedCollection };
            this.saveCollections(collections);
        }
    }

    deleteCollection(id) {
        const collections = this.getCollections().filter(c => c.id !== id);
        this.saveCollections(collections);
    }

    // History
    getHistory() {
        const data = localStorage.getItem(this.HISTORY_KEY);
        return data ? JSON.parse(data) : [];
    }

    addToHistory(request) {
        const history = this.getHistory();
        history.unshift({
            ...request,
            timestamp: new Date().toISOString()
        });
        // Keep only last 50 items
        const trimmedHistory = history.slice(0, 50);
        localStorage.setItem(this.HISTORY_KEY, JSON.stringify(trimmedHistory));
    }

    clearHistory() {
        localStorage.setItem(this.HISTORY_KEY, JSON.stringify([]));
    }

    // Environments
    getEnvironments() {
        const data = localStorage.getItem(this.ENVIRONMENTS_KEY);
        return data ? JSON.parse(data) : [];
    }

    saveEnvironments(environments) {
        localStorage.setItem(this.ENVIRONMENTS_KEY, JSON.stringify(environments));
    }

    addEnvironment(environment) {
        const environments = this.getEnvironments();
        environments.push(environment);
        this.saveEnvironments(environments);
    }

    updateEnvironment(id, updatedEnvironment) {
        const environments = this.getEnvironments();
        const index = environments.findIndex(e => e.id === id);
        if (index !== -1) {
            environments[index] = { ...environments[index], ...updatedEnvironment };
            this.saveEnvironments(environments);
        }
    }

    deleteEnvironment(id) {
        const environments = this.getEnvironments().filter(e => e.id !== id);
        this.saveEnvironments(environments);
    }

    // Settings
    getSettings() {
        const data = localStorage.getItem(this.SETTINGS_KEY);
        return data ? JSON.parse(data) : { theme: 'dark' };
    }

    saveSettings(settings) {
        localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
    }
}

export default new StorageService();
