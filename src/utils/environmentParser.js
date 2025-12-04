export function parseEnvironmentVariables(text, variables) {
    if (!text || !variables) return text;

    let result = text;

    // Replace {{variableName}} with actual values
    const regex = /\{\{([^}]+)\}\}/g;
    result = result.replace(regex, (match, variableName) => {
        const variable = variables.find(v => v.key === variableName.trim());
        return variable && variable.enabled ? variable.value : match;
    });

    return result;
}

export function extractVariables(text) {
    const regex = /\{\{([^}]+)\}\}/g;
    const variables = new Set();
    let match;

    while ((match = regex.exec(text)) !== null) {
        variables.add(match[1].trim());
    }

    return Array.from(variables);
}

export function validateUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        // Check if it's a relative URL or has environment variables
        if (url.includes('{{') || url.startsWith('/')) {
            return true;
        }
        return false;
    }
}
