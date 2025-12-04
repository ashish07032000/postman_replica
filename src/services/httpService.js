import axios from 'axios';

class HttpService {
    async sendRequest(config) {
        const startTime = Date.now();

        try {
            const response = await axios({
                method: config.method,
                url: config.url,
                headers: config.headers,
                data: config.body,
                params: config.params,
                timeout: 30000,
                validateStatus: () => true // Don't throw on any status
            });

            const endTime = Date.now();
            const duration = endTime - startTime;

            return {
                success: true,
                status: response.status,
                statusText: response.statusText,
                headers: response.headers,
                data: response.data,
                duration,
                size: JSON.stringify(response.data).length
            };
        } catch (error) {
            const endTime = Date.now();
            const duration = endTime - startTime;

            return {
                success: false,
                error: error.message,
                duration,
                status: error.response?.status || 0,
                statusText: error.response?.statusText || 'Error',
                headers: error.response?.headers || {},
                data: error.response?.data || null
            };
        }
    }
}

export default new HttpService();
