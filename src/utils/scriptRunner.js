import PMApi from './pmApi';

class ScriptRunner {
    constructor() {
        this.consoleLogs = [];
    }

    // Execute pre-request script
    async executePreRequestScript(script, context) {
        if (!script || !script.trim()) return context;

        const pm = new PMApi();

        // Set up context
        pm.environment = context.environment || {};
        pm.globals = context.globals || {};
        pm.variables = context.variables || {};
        pm.request = context.request || {};

        // Create sandboxed console
        const sandboxConsole = {
            log: (...args) => {
                this.consoleLogs.push({
                    type: 'log',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            },
            error: (...args) => {
                this.consoleLogs.push({
                    type: 'error',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            },
            warn: (...args) => {
                this.consoleLogs.push({
                    type: 'warn',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            }
        };

        try {
            // Create function with pm and console in scope
            const scriptFunction = new Function('pm', 'console', script);
            scriptFunction(pm, sandboxConsole);

            // Return updated context
            return {
                environment: pm.environment,
                globals: pm.globals,
                variables: pm.variables,
                request: pm.request
            };
        } catch (error) {
            this.consoleLogs.push({
                type: 'error',
                message: `Pre-request Script Error: ${error.message}`,
                timestamp: new Date().toISOString()
            });
            throw error;
        }
    }

    // Execute test script
    async executeTestScript(script, context) {
        if (!script || !script.trim()) return { testResults: [], context };

        const pm = new PMApi();

        // Set up context
        pm.environment = context.environment || {};
        pm.globals = context.globals || {};
        pm.variables = context.variables || {};
        pm.request = context.request || {};
        pm.response = context.response || {};
        pm.cookies = context.cookies || {};

        // Create sandboxed console
        const sandboxConsole = {
            log: (...args) => {
                this.consoleLogs.push({
                    type: 'log',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            },
            error: (...args) => {
                this.consoleLogs.push({
                    type: 'error',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            },
            warn: (...args) => {
                this.consoleLogs.push({
                    type: 'warn',
                    message: args.map(arg =>
                        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                    ).join(' '),
                    timestamp: new Date().toISOString()
                });
            }
        };

        try {
            // Create function with pm and console in scope
            const scriptFunction = new Function('pm', 'console', script);
            scriptFunction(pm, sandboxConsole);

            // Return test results and updated context
            return {
                testResults: pm.testResults,
                context: {
                    environment: pm.environment,
                    globals: pm.globals,
                    variables: pm.variables
                }
            };
        } catch (error) {
            this.consoleLogs.push({
                type: 'error',
                message: `Test Script Error: ${error.message}`,
                timestamp: new Date().toISOString()
            });
            return {
                testResults: [{
                    name: 'Script Execution',
                    passed: false,
                    error: error.message
                }],
                context
            };
        }
    }

    // Get console logs
    getConsoleLogs() {
        return this.consoleLogs;
    }

    // Clear console logs
    clearConsoleLogs() {
        this.consoleLogs = [];
    }
}

export default ScriptRunner;
