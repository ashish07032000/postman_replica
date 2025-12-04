import React, { useState } from 'react';
import cookieService from '../services/cookieService';

function CookieManager({ url, responseCookies }) {
    const [domain, setDomain] = useState('');
    const [cookies, setCookies] = useState([]);

    React.useEffect(() => {
        if (url) {
            try {
                const urlObj = new URL(url);
                const extractedDomain = urlObj.hostname;
                setDomain(extractedDomain);
                setCookies(cookieService.getCookiesForDomain(extractedDomain));
            } catch (e) {
                // Invalid URL
            }
        }
    }, [url]);

    const handleDelete = (cookieName) => {
        if (window.confirm(`Delete cookie "${cookieName}"?`)) {
            cookieService.deleteCookie(domain, cookieName);
            setCookies(cookieService.getCookiesForDomain(domain));
        }
    };

    const handleClearAll = () => {
        if (window.confirm('Clear all cookies for this domain?')) {
            cookieService.clearDomainCookies(domain);
            setCookies([]);
        }
    };

    return (
        <div style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '14px', margin: 0 }}>Cookies {domain && `for ${domain}`}</h3>
                {cookies.length > 0 && (
                    <button
                        onClick={handleClearAll}
                        style={{
                            padding: '4px 12px',
                            fontSize: '12px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            color: 'var(--accent-error)'
                        }}
                    >
                        Clear All
                    </button>
                )}
            </div>

            {responseCookies && responseCookies.length > 0 && (
                <div style={{
                    marginBottom: '16px',
                    padding: '12px',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--accent-success)'
                }}>
                    <strong style={{ fontSize: '13px', color: 'var(--accent-success)' }}>
                        Cookies received in response:
                    </strong>
                    <div style={{ marginTop: '8px', fontSize: '12px', fontFamily: 'monospace' }}>
                        {responseCookies.map((cookie, index) => (
                            <div key={index} style={{ marginBottom: '4px' }}>
                                {cookie.name} = {cookie.value}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {cookies.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '32px',
                    color: 'var(--text-tertiary)',
                    fontSize: '13px'
                }}>
                    No cookies stored for this domain
                </div>
            ) : (
                <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden'
                }}>
                    <table style={{ width: '100%', fontSize: '12px', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: 'var(--bg-secondary)' }}>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>Name</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>Value</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>Path</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>Expires</th>
                                <th style={{ padding: '8px', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cookies.map((cookie, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '8px', fontFamily: 'monospace' }}>{cookie.name}</td>
                                    <td style={{ padding: '8px', fontFamily: 'monospace', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {cookie.value}
                                    </td>
                                    <td style={{ padding: '8px' }}>{cookie.path}</td>
                                    <td style={{ padding: '8px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                                        {cookie.expires ? new Date(cookie.expires).toLocaleDateString() : 'Session'}
                                    </td>
                                    <td style={{ padding: '8px', textAlign: 'center' }}>
                                        <button
                                            onClick={() => handleDelete(cookie.name)}
                                            style={{
                                                padding: '2px 8px',
                                                fontSize: '11px',
                                                backgroundColor: 'transparent',
                                                border: '1px solid var(--border-color)',
                                                borderRadius: 'var(--radius-sm)',
                                                cursor: 'pointer',
                                                color: 'var(--accent-error)'
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default CookieManager;
