export function parseCurl(curlCommand) {
    try {
        // Remove 'curl' from the beginning and trim
        let cmd = curlCommand.trim();
        if (cmd.startsWith('curl ')) {
            cmd = cmd.substring(5).trim();
        }

        const result = {
            method: 'GET',
            url: '',
            headers: [],
            body: '',
            params: []
        };

        // Extract method first (-X or --request)
        const methodMatch = cmd.match(/(?:-X|--request)\s+['"]?(\w+)['"]?/i);
        if (methodMatch) {
            result.method = methodMatch[1].toUpperCase();
            cmd = cmd.replace(methodMatch[0], '');
        }

        // Extract headers (-H or --header) and remove them from cmd
        const headerRegex = /(?:-H|--header)\s+['"]([^'"]+)['"]/g;
        let headerMatch;
        while ((headerMatch = headerRegex.exec(cmd)) !== null) {
            const headerParts = headerMatch[1].split(':');
            if (headerParts.length >= 2) {
                const key = headerParts[0].trim();
                const value = headerParts.slice(1).join(':').trim();
                result.headers.push({ key, value, enabled: true });
            }
        }
        cmd = cmd.replace(headerRegex, '');

        // Extract data/body (-d, --data, --data-raw, --data-binary) and remove from cmd
        const dataMatch = cmd.match(/(?:-d|--data|--data-raw|--data-binary)\s+['"](.+?)['"]/s);
        if (dataMatch) {
            result.body = dataMatch[1];
            cmd = cmd.replace(dataMatch[0], '');
            // If method is still GET and we have data, change to POST
            if (result.method === 'GET') {
                result.method = 'POST';
            }
        }

        // Extract user authentication (-u or --user) and remove from cmd
        const userMatch = cmd.match(/(?:-u|--user)\s+['"]?([^'":\s]+):([^'"\s]+)['"]?/);
        if (userMatch) {
            result.authType = 'basic';
            result.basicUsername = userMatch[1];
            result.basicPassword = userMatch[2];
            cmd = cmd.replace(userMatch[0], '');
        }

        // Now extract URL - should be the remaining non-flag argument
        // Look for URLs (http:// or https://) or quoted strings
        const urlMatch = cmd.match(/(?:https?:\/\/[^\s'"]+|['"]([^'"]+)['"]|([^\s-][^\s]*))/);
        if (urlMatch) {
            result.url = urlMatch[1] || urlMatch[2] || urlMatch[0];
            // Clean up the URL (remove quotes if present)
            result.url = result.url.replace(/^['"]|['"]$/g, '');
        }

        // Extract bearer token from Authorization header
        const authHeader = result.headers.find(h => h.key.toLowerCase() === 'authorization');
        if (authHeader && authHeader.value.startsWith('Bearer ')) {
            result.authType = 'bearer';
            result.bearerToken = authHeader.value.substring(7);
            // Remove the Authorization header since we'll handle it via auth
            result.headers = result.headers.filter(h => h.key.toLowerCase() !== 'authorization');
        }

        return result;
    } catch (error) {
        throw new Error('Failed to parse cURL command: ' + error.message);
    }
}

export function isValidCurl(text) {
    return text.trim().startsWith('curl ') || text.trim().startsWith('curl\n');
}
