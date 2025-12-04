import React, { useState } from 'react';
import KeyValueEditor from './KeyValueEditor';
import FormDataEditor from './FormDataEditor';
import PreRequestScript from './PreRequestScript';
import Tests from './Tests';
import CookieManager from './CookieManager';

function RequestBuilder({ request, onRequestChange, onSend, onSave, loading }) {
    const [activeOption, setActiveOption] = useState('params');
    const [bodyType, setBodyType] = useState('json');

    const handleMethodChange = (e) => {
        onRequestChange({ ...request, method: e.target.value });
    };

    const handleUrlChange = (e) => {
        onRequestChange({ ...request, url: e.target.value });
    };

    const handleParamsChange = (params) => {
        onRequestChange({ ...request, params });
    };

    const handleHeadersChange = (headers) => {
        onRequestChange({ ...request, headers });
    };

    const handleBodyChange = (e) => {
        onRequestChange({ ...request, body: e.target.value });
    };

    const handleAuthChange = (auth) => {
        onRequestChange({ ...request, auth });
    };

    return (
        <div className="request-builder">
            <div className="request-url-bar">
                <select
                    className="method-select"
                    value={request.method}
                    onChange={handleMethodChange}
                >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="PATCH">PATCH</option>
                    <option value="DELETE">DELETE</option>
                    <option value="HEAD">HEAD</option>
                    <option value="OPTIONS">OPTIONS</option>
                </select>
                <input
                    type="text"
                    className="url-input"
                    placeholder="Enter request URL (e.g., https://api.example.com/users or {{baseUrl}}/users)"
                    value={request.url}
                    onChange={handleUrlChange}
                />
                <button
                    className="save-btn"
                    onClick={onSave}
                >
                    Save
                </button>
                <button
                    className="send-btn"
                    onClick={onSend}
                    disabled={loading || !request.url}
                >
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </div>

            <div className="request-options">
                <button
                    className={`option-tab ${activeOption === 'params' ? 'active' : ''}`}
                    onClick={() => setActiveOption('params')}
                >
                    Params
                </button>
                <button
                    className={`option-tab ${activeOption === 'headers' ? 'active' : ''}`}
                    onClick={() => setActiveOption('headers')}
                >
                    Headers
                </button>
                <button
                    className={`option-tab ${activeOption === 'body' ? 'active' : ''}`}
                    onClick={() => setActiveOption('body')}
                >
                    Body
                </button>
                <button
                    className={`option-tab ${activeOption === 'auth' ? 'active' : ''}`}
                    onClick={() => setActiveOption('auth')}
                >
                    Auth
                </button>
                <button
                    className={`option-tab ${activeOption === 'prerequest' ? 'active' : ''}`}
                    onClick={() => setActiveOption('prerequest')}
                >
                    Pre-request Script
                </button>
                <button
                    className={`option-tab ${activeOption === 'tests' ? 'active' : ''}`}
                    onClick={() => setActiveOption('tests')}
                >
                    Tests
                </button>
                <button
                    className={`option-tab ${activeOption === 'cookies' ? 'active' : ''}`}
                    onClick={() => setActiveOption('cookies')}
                >
                    Cookies
                </button>
            </div>

            <div className="option-content">
                {activeOption === 'params' && (
                    <KeyValueEditor
                        data={request.params || []}
                        onChange={handleParamsChange}
                        placeholder="param"
                    />
                )}

                {activeOption === 'headers' && (
                    <KeyValueEditor
                        data={request.headers || []}
                        onChange={handleHeadersChange}
                        placeholder="header"
                    />
                )}

                {activeOption === 'body' && (
                    <div className="body-editor">
                        <div className="body-type-selector">
                            <button
                                className={`body-type-btn ${bodyType === 'json' ? 'active' : ''}`}
                                onClick={() => setBodyType('json')}
                            >
                                JSON
                            </button>
                            <button
                                className={`body-type-btn ${bodyType === 'raw' ? 'active' : ''}`}
                                onClick={() => setBodyType('raw')}
                            >
                                Raw
                            </button>
                            <button
                                className={`body-type-btn ${bodyType === 'form' ? 'active' : ''}`}
                                onClick={() => setBodyType('form')}
                            >
                                Form Data
                            </button>
                        </div>
                        {bodyType === 'form' ? (
                            <FormDataEditor
                                data={request.formData || []}
                                onChange={(formData) => onRequestChange({ ...request, formData })}
                            />
                        ) : (
                            <textarea
                                placeholder={bodyType === 'json' ? '{\n  "key": "value"\n}' : 'Enter request body'}
                                value={request.body || ''}
                                onChange={handleBodyChange}
                            />
                        )}
                    </div>
                )}

                {activeOption === 'auth' && (
                    <div>
                        <div className="body-type-selector">
                            <button
                                className={`body-type-btn ${request.authType === 'bearer' ? 'active' : ''}`}
                                onClick={() => onRequestChange({ ...request, authType: 'bearer' })}
                            >
                                Bearer Token
                            </button>
                            <button
                                className={`body-type-btn ${request.authType === 'basic' ? 'active' : ''}`}
                                onClick={() => onRequestChange({ ...request, authType: 'basic' })}
                            >
                                Basic Auth
                            </button>
                            <button
                                className={`body-type-btn ${request.authType === 'apikey' ? 'active' : ''}`}
                                onClick={() => onRequestChange({ ...request, authType: 'apikey' })}
                            >
                                API Key
                            </button>
                        </div>
                        <div style={{ marginTop: '16px' }}>
                            {request.authType === 'bearer' && (
                                <input
                                    type="text"
                                    className="url-input"
                                    placeholder="Enter bearer token"
                                    value={request.bearerToken || ''}
                                    onChange={(e) => onRequestChange({ ...request, bearerToken: e.target.value })}
                                />
                            )}
                            {request.authType === 'basic' && (
                                <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                                    <input
                                        type="text"
                                        className="url-input"
                                        placeholder="Username"
                                        value={request.basicUsername || ''}
                                        onChange={(e) => onRequestChange({ ...request, basicUsername: e.target.value })}
                                    />
                                    <input
                                        type="password"
                                        className="url-input"
                                        placeholder="Password"
                                        value={request.basicPassword || ''}
                                        onChange={(e) => onRequestChange({ ...request, basicPassword: e.target.value })}
                                    />
                                </div>
                            )}
                            {request.authType === 'apikey' && (
                                <KeyValueEditor
                                    data={request.apiKeyData || [{ key: '', value: '', enabled: true }]}
                                    onChange={(apiKeyData) => onRequestChange({ ...request, apiKeyData })}
                                    placeholder="key"
                                />
                            )}
                        </div>
                    </div>
                )}

                {activeOption === 'prerequest' && (
                    <PreRequestScript
                        script={request.preRequestScript || ''}
                        onChange={(script) => onRequestChange({ ...request, preRequestScript: script })}
                    />
                )}

                {activeOption === 'tests' && (
                    <Tests
                        script={request.testScript || ''}
                        onChange={(script) => onRequestChange({ ...request, testScript: script })}
                        testResults={request.testResults}
                    />
                )}

                {activeOption === 'cookies' && (
                    <CookieManager
                        url={request.url}
                        responseCookies={request.responseCookies}
                    />
                )}
            </div>
        </div>
    );
}

export default RequestBuilder;
