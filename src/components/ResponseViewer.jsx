import React, { useState } from 'react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json';
import xml from 'react-syntax-highlighter/dist/esm/languages/hljs/xml';
import { atomOneDark, atomOneLight } from 'react-syntax-highlighter/dist/esm/styles/hljs';

SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('xml', xml);

function ResponseViewer({ response, theme }) {
    const [activeTab, setActiveTab] = useState('body');

    if (!response) {
        return (
            <div className="response-viewer">
                <div className="empty-state">
                    <div className="empty-state-icon">📡</div>
                    <div className="empty-state-text">No response yet</div>
                    <div className="empty-state-subtext">Send a request to see the response</div>
                </div>
            </div>
        );
    }

    const formatBytes = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    };

    const formatBody = () => {
        if (!response.data) return 'No response body';

        try {
            if (typeof response.data === 'object') {
                return JSON.stringify(response.data, null, 2);
            }
            // Try to parse as JSON
            const parsed = JSON.parse(response.data);
            return JSON.stringify(parsed, null, 2);
        } catch {
            return String(response.data);
        }
    };

    const getLanguage = () => {
        const contentType = response.headers?.['content-type'] || '';
        if (contentType.includes('json')) return 'json';
        if (contentType.includes('xml')) return 'xml';
        return 'text';
    };

    const isSuccess = response.status >= 200 && response.status < 300;

    return (
        <div className="response-viewer">
            <div className="response-header">
                <div className="response-status">
                    <span>Status:</span>
                    <span className={`status-badge ${isSuccess ? 'success' : 'error'}`}>
                        {response.status} {response.statusText}
                    </span>
                </div>
                <div className="response-time">
                    Time: {response.duration}ms
                </div>
                <div className="response-size">
                    Size: {formatBytes(response.size || 0)}
                </div>
            </div>

            <div className="response-tabs">
                <button
                    className={`response-tab ${activeTab === 'body' ? 'active' : ''}`}
                    onClick={() => setActiveTab('body')}
                >
                    Body
                </button>
                <button
                    className={`response-tab ${activeTab === 'headers' ? 'active' : ''}`}
                    onClick={() => setActiveTab('headers')}
                >
                    Headers
                </button>
            </div>

            <div className="response-content">
                {activeTab === 'body' && (
                    <div className="response-body">
                        {response.error ? (
                            <div style={{ color: 'var(--accent-error)', padding: '16px' }}>
                                <strong>Error:</strong> {response.error}
                            </div>
                        ) : (
                            <SyntaxHighlighter
                                language={getLanguage()}
                                style={theme === 'dark' ? atomOneDark : atomOneLight}
                                customStyle={{
                                    margin: 0,
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: '13px',
                                    lineHeight: '1.6'
                                }}
                            >
                                {formatBody()}
                            </SyntaxHighlighter>
                        )}
                    </div>
                )}

                {activeTab === 'headers' && (
                    <div className="response-body">
                        <pre>
                            {Object.entries(response.headers || {}).map(([key, value]) => (
                                <div key={key} style={{ marginBottom: '8px' }}>
                                    <strong>{key}:</strong> {value}
                                </div>
                            ))}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ResponseViewer;
