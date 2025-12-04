import React from 'react';

function Console({ logs, onClear, isOpen, onToggle }) {
    if (!isOpen) {
        return (
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                height: '32px',
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                cursor: 'pointer',
                zIndex: 100
            }} onClick={onToggle}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    📋 Console ({logs.length})
                </span>
            </div>
        );
    }

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: '300px',
            backgroundColor: 'var(--bg-primary)',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 100
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 16px',
                borderBottom: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-secondary)'
            }}>
                <span style={{ fontSize: '14px', fontWeight: 600 }}>Console</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        onClick={onClear}
                        style={{
                            padding: '4px 12px',
                            fontSize: '12px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            color: 'var(--text-secondary)'
                        }}
                    >
                        Clear
                    </button>
                    <button
                        onClick={onToggle}
                        style={{
                            padding: '4px 8px',
                            fontSize: '14px',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-secondary)'
                        }}
                    >
                        ▼
                    </button>
                </div>
            </div>

            <div style={{
                flex: 1,
                overflow: 'auto',
                padding: '8px',
                fontFamily: 'monospace',
                fontSize: '12px'
            }}>
                {logs.length === 0 ? (
                    <div style={{ color: 'var(--text-tertiary)', padding: '16px', textAlign: 'center' }}>
                        No console output
                    </div>
                ) : (
                    logs.map((log, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '4px 8px',
                                marginBottom: '2px',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: log.type === 'error' ? 'rgba(239, 68, 68, 0.1)' :
                                    log.type === 'warn' ? 'rgba(245, 158, 11, 0.1)' :
                                        'transparent',
                                color: log.type === 'error' ? 'var(--accent-error)' :
                                    log.type === 'warn' ? 'var(--accent-warning)' :
                                        'var(--text-primary)'
                            }}
                        >
                            <span style={{ color: 'var(--text-tertiary)', marginRight: '8px' }}>
                                {new Date(log.timestamp).toLocaleTimeString()}
                            </span>
                            <span style={{ marginRight: '8px', fontWeight: 600 }}>
                                {log.type === 'error' ? '❌' : log.type === 'warn' ? '⚠️' : 'ℹ️'}
                            </span>
                            <span>{log.message}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Console;
