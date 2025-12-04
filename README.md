# API Tester - Desktop Application

A powerful, Postman-like API testing desktop application built with Electron, React, and Node.js. Test APIs, manage collections, use environment variables, and more!

![API Tester](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- 🚀 **Full HTTP Support** - GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS
- 📁 **Collections** - Organize and save your API requests
- 🔐 **Authentication** - Bearer Token, Basic Auth, API Key support
- 🌍 **Environment Variables** - Use `{{variable}}` syntax for dynamic values
- 📜 **Request History** - Automatically tracks your last 50 requests
- 🎨 **Beautiful UI** - Modern design with dark/light theme support
- 💾 **Local Storage** - All data saved locally on your machine
- ⚡ **Fast & Lightweight** - Built with performance in mind
- 🖥️ **Cross-Platform** - Works on Windows, macOS, and Linux

## 🎯 Screenshots

### Main Interface
- Clean, intuitive request builder
- Syntax-highlighted response viewer
- Organized sidebar with collections and history

### Key Features
- **Request Builder**: Configure method, URL, params, headers, body, and auth
- **Response Viewer**: View status, headers, and formatted response body
- **Collections**: Save and organize requests into collections
- **Environment Variables**: Define variables like `{{baseUrl}}` for reusability

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd c:\Users\amit\.gemini\antigravity\scratch\Postman
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   npm start
   ```

   This will:
   - Start the React development server on `http://localhost:3000`
   - Launch the Electron desktop application
   - Open DevTools automatically in development mode

## 📖 How to Use

### Making Your First Request

1. **Enter a URL** in the request bar (e.g., `https://jsonplaceholder.typicode.com/users`)
2. **Select HTTP method** (GET, POST, etc.)
3. **Click "Send"** to execute the request
4. **View the response** in the response viewer below

### Adding Headers

1. Click the **"Headers"** tab
2. Click **"+ Add header"**
3. Enter key-value pairs (e.g., `Content-Type: application/json`)
4. Toggle the checkbox to enable/disable headers

### Sending Request Body

1. Click the **"Body"** tab
2. Select body type: **JSON**, **Raw**, or **Form Data**
3. Enter your request body
4. For JSON, use proper JSON format:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com"
   }
   ```

### Using Authentication

1. Click the **"Auth"** tab
2. Select authentication type:
   - **Bearer Token**: Enter your token
   - **Basic Auth**: Enter username and password
   - **API Key**: Add custom header key-value pairs
3. The auth will be automatically added to your request

### Saving Requests to Collections

1. Configure your request
2. Click the **"Save"** button
3. Enter or select a collection name
4. Enter a request name
5. Access saved requests from the **Collections** tab in the sidebar

### Using Environment Variables

1. Go to the **"Env"** tab in the sidebar
2. Click **"+ New Environment"**
3. Add variables (e.g., `baseUrl`, `apiKey`)
4. Use variables in requests with `{{variableName}}` syntax
   - Example: `{{baseUrl}}/api/users`
   - Example: Header value: `{{apiKey}}`

### Viewing Request History

1. Click the **"History"** tab in the sidebar
2. Click any request to load it in a new tab
3. History automatically saves your last 50 requests

## 🏗️ Building for Production

### Build for Current Platform
```bash
npm run build
```

### Build for Specific Platforms
```bash
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

The built application will be in the `dist` folder.

## 🛠️ Technology Stack

- **Electron** - Desktop application framework
- **React** - UI library
- **Axios** - HTTP client
- **React Syntax Highlighter** - Code syntax highlighting
- **LocalStorage** - Data persistence

## 📁 Project Structure

```
Postman/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Sidebar with collections/history
│   │   ├── TabManager.jsx        # Request tabs management
│   │   ├── RequestBuilder.jsx    # Request configuration
│   │   ├── ResponseViewer.jsx    # Response display
│   │   └── KeyValueEditor.jsx    # Reusable key-value editor
│   ├── services/
│   │   ├── httpService.js        # HTTP request handler
│   │   └── storageService.js     # Local storage manager
│   ├── utils/
│   │   └── environmentParser.js  # Environment variable parser
│   ├── styles/
│   │   ├── App.css              # Main styles
│   │   └── themes.css           # Theme variables
│   ├── App.jsx                  # Main application component
│   └── index.jsx                # React entry point
├── electron.js                  # Electron main process
└── package.json                 # Dependencies and scripts
```

## 🎨 Themes

The application supports both **dark** and **light** themes. Toggle between them using the theme button in the bottom-right corner.

## 🔧 Development

### Running in Development Mode
```bash
npm start
```

### Available Scripts

- `npm start` - Run the app in development mode
- `npm run react-start` - Start only the React dev server
- `npm run react-build` - Build the React app for production
- `npm run build` - Build the complete desktop application

## 📝 Example Requests

### GET Request
```
URL: https://jsonplaceholder.typicode.com/users
Method: GET
```

### POST Request with JSON Body
```
URL: https://jsonplaceholder.typicode.com/posts
Method: POST
Headers:
  Content-Type: application/json
Body:
{
  "title": "My Post",
  "body": "This is the content",
  "userId": 1
}
```

### Using Environment Variables
```
Environment: Production
Variables:
  baseUrl: https://api.example.com
  apiKey: your-api-key-here

Request:
  URL: {{baseUrl}}/users
  Headers:
    Authorization: Bearer {{apiKey}}
```

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by Postman
- Built with modern web technologies
- Designed for developers, by developers

## 📞 Support

If you encounter any issues or have questions, please open an issue on the repository.

---

**Happy API Testing! 🚀**
