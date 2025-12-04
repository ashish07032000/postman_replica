import React from 'react';

function Tests({ script, onChange, testResults }) {
    const passedTests = testResults?.filter(t => t.passed).length || 0;
    const totalTests = testResults?.length || 0;

    return (
        <div style={{ padding: '16px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                        Tests
                    </h3>
                    {testResults && testResults.length > 0 && (
                        <div style={{
                            fontSize: '12px',
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: passedTests === totalTests ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: passedTests === totalTests ? 'var(--accent-success)' : 'var(--accent-error)',
                            fontWeight: 600
                        }}>
                            {passedTests}/{totalTests} passed
                        </div>
                    )}
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Write tests to validate the response. Use <code style={{
                        backgroundColor: 'var(--bg-tertiary)',
                        padding: '2px 6px',
                        borderRadius: 'var(--radius-sm)',
                        fontFamily: 'monospace'
                    }}>pm.test()</code> to create assertions.
                </p>
            </div>

            {testResults && testResults.length > 0 && (
                <div style={{
                    marginBottom: '12px',
                    padding: '12px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    maxHeight: '150px',
                    overflow: 'auto'
                }}>
                    <strong style={{ fontSize: '13px', marginBottom: '8px', display: 'block' }}>Test Results:</strong>
                    {testResults.map((test, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '6px 8px',
                                marginBottom: '4px',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: test.passed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                fontSize: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <span>{test.passed ? '✓' : '✗'}</span>
                            <span style={{ flex: 1, color: 'var(--text-primary)' }}>{test.name}</span>
                            {test.error && (
                                <span style={{ fontSize: '11px', color: 'var(--accent-error)' }}>{test.error}</span>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <textarea
                value={script}
                onChange={(e) => onChange(e.target.value)}
                placeholder={`// Example:\npm.test("Status code is 200", function () {\n    pm.response.to.have.status(200);\n});\n\npm.test("Response has data", function () {\n    const jsonData = pm.response.json();\n    pm.expect(jsonData).to.have.property('data');\n});\n\nconsole.log("Tests executed");`}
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
                    <li><code>pm.test(name, function)</code> - Create a test</li>
                    <li><code>pm.expect(value).to.equal(expected)</code> - Assert equality</li>
                    <li><code>pm.response.to.have.status(code)</code> - Check status code</li>
                    <li><code>pm.response.json()</code> - Parse response as JSON</li>
                    <li><code>pm.response.to.have.header(name)</code> - Check header exists</li>
                </ul>
            </div>
        </div>
    );
}

export default Tests;
