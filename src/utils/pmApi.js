// Postman pm.* API compatibility layer
class PMApi {
    constructor() {
        this.environment = {};
        this.globals = {};
        this.variables = {};
        this.request = {};
        this.response = {};
        this.cookies = {};
        this.tests = {};
        this.testResults = [];
    }

    // Environment methods
    setEnvironmentVariable(key, value) {
        this.environment[key] = value;
    }

    getEnvironmentVariable(key) {
        return this.environment[key];
    }

    clearEnvironmentVariable(key) {
        delete this.environment[key];
    }

    clearEnvironmentVariables() {
        this.environment = {};
    }

    // Global methods
    setGlobalVariable(key, value) {
        this.globals[key] = value;
    }

    getGlobalVariable(key) {
        return this.globals[key];
    }

    clearGlobalVariable(key) {
        delete this.globals[key];
    }

    clearGlobalVariables() {
        this.globals = {};
    }

    // Variable methods (checks environment, then globals)
    get(key) {
        return this.environment[key] ?? this.globals[key] ?? this.variables[key];
    }

    set(key, value) {
        this.variables[key] = value;
    }

    // Test methods
    test(testName, testFunction) {
        try {
            testFunction();
            this.testResults.push({
                name: testName,
                passed: true,
                error: null
            });
        } catch (error) {
            this.testResults.push({
                name: testName,
                passed: false,
                error: error.message
            });
        }
    }

    expect(value) {
        return new PMExpect(value);
    }

    // Response methods
    getResponseHeader(headerName) {
        if (!this.response.headers) return null;
        const header = Object.keys(this.response.headers).find(
            h => h.toLowerCase() === headerName.toLowerCase()
        );
        return header ? this.response.headers[header] : null;
    }

    getResponseTime() {
        return this.response.responseTime || 0;
    }

    getResponseCode() {
        return this.response.code || this.response.status || 0;
    }

    // Cookie methods
    getCookie(name) {
        return this.cookies[name];
    }

    // Utility methods
    sendRequest(requestName, callback) {
        // Placeholder for chaining requests
        console.log('sendRequest not implemented yet');
    }
}

class PMExpect {
    constructor(value) {
        this.value = value;
        this.negated = false;
    }

    get not() {
        this.negated = !this.negated;
        return this;
    }

    get to() {
        return this;
    }

    get be() {
        return this;
    }

    get have() {
        return this;
    }

    equal(expected) {
        const result = this.value === expected;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to equal ${expected}`);
        }
    }

    eql(expected) {
        const result = JSON.stringify(this.value) === JSON.stringify(expected);
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${JSON.stringify(this.value)} ${this.negated ? 'not ' : ''}to deep equal ${JSON.stringify(expected)}`);
        }
    }

    include(expected) {
        let result;
        if (typeof this.value === 'string') {
            result = this.value.includes(expected);
        } else if (Array.isArray(this.value)) {
            result = this.value.includes(expected);
        } else if (typeof this.value === 'object') {
            result = expected in this.value;
        }
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to include ${expected}`);
        }
    }

    match(regex) {
        const result = regex.test(this.value);
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to match ${regex}`);
        }
    }

    get ok() {
        const result = !!this.value;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to be truthy`);
        }
    }

    get true() {
        const result = this.value === true;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to be true`);
        }
    }

    get false() {
        const result = this.value === false;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to be false`);
        }
    }

    get null() {
        const result = this.value === null;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to be null`);
        }
    }

    get undefined() {
        const result = this.value === undefined;
        if (this.negated ? result : !result) {
            throw new Error(`Expected ${this.value} ${this.negated ? 'not ' : ''}to be undefined`);
        }
    }

    property(prop, value) {
        const hasProp = prop in this.value;
        if (this.negated ? hasProp : !hasProp) {
            throw new Error(`Expected object ${this.negated ? 'not ' : ''}to have property ${prop}`);
        }
        if (value !== undefined && this.value[prop] !== value) {
            throw new Error(`Expected property ${prop} to equal ${value}, got ${this.value[prop]}`);
        }
    }

    status(code) {
        this.equal(code);
    }

    header(name, value) {
        const hasHeader = name in this.value;
        if (this.negated ? hasHeader : !hasHeader) {
            throw new Error(`Expected ${this.negated ? 'not ' : ''}to have header ${name}`);
        }
        if (value !== undefined && this.value[name] !== value) {
            throw new Error(`Expected header ${name} to equal ${value}, got ${this.value[name]}`);
        }
    }

    get length() {
        return {
            above: (n) => {
                if (this.value.length <= n) {
                    throw new Error(`Expected length ${this.value.length} to be above ${n}`);
                }
            },
            below: (n) => {
                if (this.value.length >= n) {
                    throw new Error(`Expected length ${this.value.length} to be below ${n}`);
                }
            },
            equal: (n) => {
                if (this.value.length !== n) {
                    throw new Error(`Expected length ${this.value.length} to equal ${n}`);
                }
            }
        };
    }
}

export default PMApi;
