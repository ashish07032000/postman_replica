import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TabManager from './components/TabManager';
import RequestBuilder from './components/RequestBuilder';
import ResponseViewer from './components/ResponseViewer';
import Console from './components/Console';
import TopNav from './components/TopNav';
import ResizablePanel from './components/ResizablePanel';
import httpService from './services/httpService';
import storageService from './services/storageService';
import cookieService from './services/cookieService';
import workspaceService from './services/workspaceService';
import ScriptRunner from './utils/scriptRunner';
import { parseEnvironmentVariables } from './utils/environmentParser';

function App() {
    const [theme, setTheme] = useState('dark');
    const [sidebarTab, setSidebarTab] = useState('collections');
    const [tabs, setTabs] = useState([]);
    const [activeTabId, setActiveTabId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedEnvironment, setSelectedEnvironment] = useState(null);
    const [activeWorkspace, setActiveWorkspace] = useState(null);
    const [consoleLogs, setConsoleLogs] = useState([]);
    const [consoleOpen, setConsoleOpen] = useState(false);
    const [scriptRunner] = useState(new ScriptRunner());

    useEffect(() => {
        // Load settings
        const settings = storageService.getSettings();
        setTheme(settings.theme || 'dark');
        document.documentElement.setAttribute('data-theme', settings.theme || 'dark');

        // Load active workspace
        const workspace = workspaceService.getActiveWorkspace();
        setActiveWorkspace(workspace);

        // Create initial tab
        createNewTab();
    }, []);

    const createNewTab = () => {
        const newTab = {
            id: Date.now().toString(),
            name: 'New Request',
            method: 'GET',
            url: '',
            params: [],
            headers: [],
            body: '',
            formData: [],
            authType: null,
            bearerToken: '',
            basicUsername: '',
            basicPassword: '',
            apiKeyData: [],
            preRequestScript: '',
            testScript: '',
            testResults: null,
            responseCookies: null,
            response: null
        };
        setTabs([...tabs, newTab]);
        setActiveTabId(newTab.id);
    };

    const closeTab = (tabId) => {
        const newTabs = tabs.filter(t => t.id !== tabId);
        if (newTabs.length === 0) {
            createNewTab();
        } else {
            setTabs(newTabs);
            if (activeTabId === tabId) {
                setActiveTabId(newTabs[0].id);
            }
        }
    };

    const updateActiveTab = (updates) => {
        setTabs(tabs.map(tab =>
            tab.id === activeTabId ? { ...tab, ...updates } : tab
        ));
    };

    const getActiveTab = () => {
        return tabs.find(t => t.id === activeTabId);
    };

    const handleSend = async () => {
        const tab = getActiveTab();
        if (!tab || !tab.url) return;

        setLoading(true);
        scriptRunner.clearConsoleLogs();

        try {
            // Get environment variables
            const environments = storageService.getEnvironments();
            const currentEnv = environments.find(e => e.id === selectedEnvironment);
            const envVars = currentEnv?.variables || [];

            // Execute pre-request script
            let context = {
                environment: {},
                globals: {},
                variables: {},
                request: {
                    method: tab.method,
                    url: tab.url,
                    headers: tab.headers,
                    body: tab.body
                }
            };

            if (tab.preRequestScript) {
                try {
                    context = await scriptRunner.executePreRequestScript(tab.preRequestScript, context);
                    setConsoleLogs([...scriptRunner.getConsoleLogs()]);
                } catch (error) {
                    console.error('Pre-request script error:', error);
                    setConsoleLogs([...scriptRunner.getConsoleLogs()]);
                }
            }

            // Parse URL with environment variables and script variables
            let url = parseEnvironmentVariables(tab.url, envVars);

            // Apply script variables
            Object.keys(context.variables).forEach(key => {
                url = url.replace(new RegExp(`{{${key}}}`, 'g'), context.variables[key]);
            });

            // Extract domain for cookies
            const urlObj = new URL(url);
            const domain = urlObj.hostname;

            // Build headers
            const headers = {};
            tab.headers?.filter(h => h.enabled && h.key).forEach(h => {
                headers[h.key] = parseEnvironmentVariables(h.value, envVars);
            });

            // Add cookies from cookie jar
            const cookieHeader = cookieService.getCookieHeader(domain);
            if (cookieHeader) {
                headers['Cookie'] = cookieHeader;
            }

            // Add auth headers
            if (tab.authType === 'bearer' && tab.bearerToken) {
                headers['Authorization'] = `Bearer ${parseEnvironmentVariables(tab.bearerToken, envVars)}`;
            } else if (tab.authType === 'basic' && tab.basicUsername) {
                const credentials = btoa(`${tab.basicUsername}:${tab.basicPassword}`);
                headers['Authorization'] = `Basic ${credentials}`;
            } else if (tab.authType === 'apikey') {
                tab.apiKeyData?.filter(k => k.enabled && k.key).forEach(k => {
                    headers[k.key] = parseEnvironmentVariables(k.value, envVars);
                });
            }

            // Build query params
            const params = {};
            tab.params?.filter(p => p.enabled && p.key).forEach(p => {
                params[p.key] = parseEnvironmentVariables(p.value, envVars);
            });

            // Build body
            let body = null;
            if (['POST', 'PUT', 'PATCH'].includes(tab.method)) {
                if (tab.formData && tab.formData.length > 0) {
                    const formData = new FormData();
                    tab.formData.filter(f => f.enabled && f.key).forEach(f => {
                        formData.append(f.key, f.value);
                    });
                    body = formData;
                } else if (tab.body) {
                    body = parseEnvironmentVariables(tab.body, envVars);
                    if (!headers['Content-Type']) {
                        headers['Content-Type'] = 'application/json';
                    }
                }
            }

            // Send request
            const response = await httpService.sendRequest({
                method: tab.method,
                url,
                headers,
                params,
                body
            });

            // Parse cookies from response
            const responseCookies = [];
            if (response.headers && response.headers['set-cookie']) {
                const setCookieHeaders = Array.isArray(response.headers['set-cookie'])
                    ? response.headers['set-cookie']
                    : [response.headers['set-cookie']];

                setCookieHeaders.forEach(setCookie => {
                    const cookie = cookieService.parseSetCookie(setCookie, domain);
                    if (cookie) {
                        cookieService.setCookie(domain, cookie);
                        responseCookies.push(cookie);
                    }
                });
            }

            // Execute test script
            let testResults = null;
            if (tab.testScript) {
                try {
                    const testContext = {
                        ...context,
                        response: {
                            status: response.status,
                            code: response.status,
                            statusText: response.statusText,
                            headers: response.headers,
                            data: response.data,
                            responseTime: response.responseTime,
                            json: () => response.data
                        },
                        cookies: cookieService.getCookiesForDomain(domain).reduce((acc, c) => {
                            acc[c.name] = c.value;
                            return acc;
                        }, {})
                    };

                    const testResult = await scriptRunner.executeTestScript(tab.testScript, testContext);
                    testResults = testResult.testResults;
                    context = testResult.context;
                    setConsoleLogs([...scriptRunner.getConsoleLogs()]);
                } catch (error) {
                    console.error('Test script error:', error);
                    setConsoleLogs([...scriptRunner.getConsoleLogs()]);
                }
            }

            // Update tab with response
            updateActiveTab({
                response,
                testResults,
                responseCookies
            });

            // Add to history
            storageService.addToHistory({
                id: Date.now().toString(),
                method: tab.method,
                url: tab.url,
                status: response.status,
                timestamp: Date.now()
            });

        } catch (error) {
            console.error('Request failed:', error);
            setConsoleLogs([...scriptRunner.getConsoleLogs(), {
                type: 'error',
                message: `Request failed: ${error.message}`,
                timestamp: new Date().toISOString()
            }]);
            updateActiveTab({
                response: {
                    success: false,
                    error: error.message,
                    status: 0,
                    statusText: 'Error'
                }
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = () => {
        const tab = getActiveTab();
        if (!tab) return;

        const collections = storageService.getCollections();

        if (collections.length === 0) {
            alert('Please create a collection first from the sidebar');
            return;
        }

        const collectionName = prompt('Select collection (enter name):');
        if (!collectionName) return;

        let collection = collections.find(c => c.name === collectionName);

        if (!collection) {
            // Create new collection
            collection = {
                id: Date.now().toString(),
                name: collectionName,
                requests: []
            };
            collections.push(collection);
        }

        const requestName = prompt('Enter request name:', tab.url);
        if (!requestName) return;

        // Add request to collection
        collection.requests = collection.requests || [];
        collection.requests.push({
            id: Date.now().toString(),
            name: requestName,
            method: tab.method,
            url: tab.url,
            params: tab.params,
            headers: tab.headers,
            body: tab.body,
            formData: tab.formData,
            authType: tab.authType,
            bearerToken: tab.bearerToken,
            basicUsername: tab.basicUsername,
            basicPassword: tab.basicPassword,
            apiKeyData: tab.apiKeyData,
            preRequestScript: tab.preRequestScript,
            testScript: tab.testScript
        });

        storageService.saveCollections(collections);
        alert('Request saved successfully!');
    };

    const handleRequestSelect = (request) => {
        const newTab = {
            id: Date.now().toString(),
            ...request,
            testResults: null,
            responseCookies: null,
            response: null
        };
        setTabs([...tabs, newTab]);
        setActiveTabId(newTab.id);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        storageService.saveSettings({ theme: newTheme });
    };

    const handleImport = () => {
        // Trigger import from sidebar
        setSidebarTab('collections');
    };

    const handleSettings = () => {
        alert('Settings panel coming soon!');
    };

    const activeTab = getActiveTab();

    return (
        <div className="app">
            <TopNav
                onImport={handleImport}
                onSettings={handleSettings}
                activeWorkspace={activeWorkspace}
                onWorkspaceChange={setActiveWorkspace}
            />

            <Sidebar
                activeTab={sidebarTab}
                onTabChange={setSidebarTab}
                onRequestSelect={handleRequestSelect}
                onNewRequest={createNewTab}
            />

            <div className="main-content" style={{ marginTop: '48px' }}>
                <TabManager
                    tabs={tabs}
                    activeTab={activeTabId}
                    onTabChange={setActiveTabId}
                    onTabClose={closeTab}
                    onNewTab={createNewTab}
                />

                {activeTab && (
                    <>
                        <RequestBuilder
                            request={activeTab}
                            onRequestChange={updateActiveTab}
                            onSend={handleSend}
                            onSave={handleSave}
                            loading={loading}
                        />
                        <ResizablePanel defaultHeight={50}>
                            <ResponseViewer
                                response={activeTab.response}
                                theme={theme}
                            />
                        </ResizablePanel>
                    </>
                )}
            </div>

            <Console
                logs={consoleLogs}
                onClear={() => {
                    scriptRunner.clearConsoleLogs();
                    setConsoleLogs([]);
                }}
                isOpen={consoleOpen}
                onToggle={() => setConsoleOpen(!consoleOpen)}
            />

            <button
                className="theme-toggle"
                onClick={toggleTheme}
                style={{
                    position: 'fixed',
                    bottom: consoleOpen ? '320px' : '52px',
                    right: '20px',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 1000,
                    transition: 'bottom 0.3s ease'
                }}
            >
                {theme === 'dark' ? '☀️' : '🌙'}
            </button>
        </div>
    );
}

export default App;
