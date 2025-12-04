class CookieService {
    constructor() {
        this.COOKIES_KEY = 'api_tester_cookies';
    }

    // Get all cookies
    getCookies() {
        const data = localStorage.getItem(this.COOKIES_KEY);
        return data ? JSON.parse(data) : {};
    }

    // Get cookies for a specific domain
    getCookiesForDomain(domain) {
        const allCookies = this.getCookies();
        return allCookies[domain] || [];
    }

    // Set cookie for a domain
    setCookie(domain, cookie) {
        const allCookies = this.getCookies();
        if (!allCookies[domain]) {
            allCookies[domain] = [];
        }

        // Check if cookie already exists (by name)
        const existingIndex = allCookies[domain].findIndex(c => c.name === cookie.name);
        if (existingIndex !== -1) {
            allCookies[domain][existingIndex] = cookie;
        } else {
            allCookies[domain].push(cookie);
        }

        localStorage.setItem(this.COOKIES_KEY, JSON.stringify(allCookies));
    }

    // Delete cookie
    deleteCookie(domain, cookieName) {
        const allCookies = this.getCookies();
        if (allCookies[domain]) {
            allCookies[domain] = allCookies[domain].filter(c => c.name !== cookieName);
            localStorage.setItem(this.COOKIES_KEY, JSON.stringify(allCookies));
        }
    }

    // Parse Set-Cookie header
    parseSetCookie(setCookieHeader, domain) {
        if (!setCookieHeader) return null;

        const parts = setCookieHeader.split(';').map(p => p.trim());
        const [nameValue] = parts;
        const [name, value] = nameValue.split('=');

        const cookie = {
            name: name.trim(),
            value: value ? value.trim() : '',
            domain,
            path: '/',
            expires: null,
            httpOnly: false,
            secure: false,
            sameSite: 'Lax'
        };

        // Parse attributes
        parts.slice(1).forEach(part => {
            const [key, val] = part.split('=');
            const lowerKey = key.toLowerCase();

            if (lowerKey === 'domain') cookie.domain = val;
            else if (lowerKey === 'path') cookie.path = val;
            else if (lowerKey === 'expires') cookie.expires = val;
            else if (lowerKey === 'max-age') {
                const maxAge = parseInt(val);
                cookie.expires = new Date(Date.now() + maxAge * 1000).toUTCString();
            }
            else if (lowerKey === 'httponly') cookie.httpOnly = true;
            else if (lowerKey === 'secure') cookie.secure = true;
            else if (lowerKey === 'samesite') cookie.sameSite = val;
        });

        return cookie;
    }

    // Get cookies as header string for a domain
    getCookieHeader(domain) {
        const cookies = this.getCookiesForDomain(domain);
        return cookies
            .filter(c => !this.isExpired(c))
            .map(c => `${c.name}=${c.value}`)
            .join('; ');
    }

    // Check if cookie is expired
    isExpired(cookie) {
        if (!cookie.expires) return false;
        return new Date(cookie.expires) < new Date();
    }

    // Clear all cookies
    clearAllCookies() {
        localStorage.setItem(this.COOKIES_KEY, JSON.stringify({}));
    }

    // Clear cookies for a domain
    clearDomainCookies(domain) {
        const allCookies = this.getCookies();
        delete allCookies[domain];
        localStorage.setItem(this.COOKIES_KEY, JSON.stringify(allCookies));
    }
}

export default new CookieService();
