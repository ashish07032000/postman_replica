import React from 'react';

function PreRequestScript({ script, onChange }) {
    return (
        <div style={{ padding: '16px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '12px' }}>
                <h3 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--text-primary)' }}>
                    Pre-request Script
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Execute JavaScript code before sending the request. Use <code style={{
                        backgroundColor: 'var(--bg-tertiary)',
                        padding: '2px 6px',
                        borderRadius: 'var(--radius-sm)',
                        fontFamily: 'monospace'
                    }}>pm.*</code> API to set variables, modify request, etc.
                </p>
            </div>

            <textarea
                value={script}
                onChange={(e) => onChange(e.target.value)}
                placeholder={`// Example:\npm.environment.set("timestamp", Date.now());\npm.variables.set("randomId", Math.random().toString(36));\n\nconsole.log("Pre-request script executed");`}
                style={{
                    flex: 1,
                    padding: '12px',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontFamily: 'Fira Code, monospace',
                    fontSize: '13px',
                    resize: 'none',
                    lineHeight: '1.6'
                }}
            />

            <div style={{
                marginTop: '12px',
                padding: '12px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                fontSize: '12px'
            }}>
                <strong>Available APIs:</strong>
                <ul style={{ marginTop: '8px', marginLeft: '20px', color: 'var(--text-secondary)' }}>
                    <li><code>pm.environment.set(key, value)</code> - Set environment variable</li>
                    <li><code>pm.globals.set(key, value)</code> - Set global variable</li>
                    <li><code>pm.variables.set(key, value)</code> - Set local variable</li>
                    <li><code>console.log(message)</code> - Log to console</li>
                </ul>
            </div>
        </div>
    );
}

export default PreRequestScript;
