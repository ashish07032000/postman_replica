import React, { useState } from 'react';
import workspaceService from '../services/workspaceService';

function TopNav({ onImport, onSettings, activeWorkspace, onWorkspaceChange }) {
    const [showWorkspaces, setShowWorkspaces] = useState(false);
    const [workspaces, setWorkspaces] = useState(workspaceService.getWorkspaces());

    const handleWorkspaceChange = (workspace) => {
        workspaceService.setActiveWorkspace(workspace.id);
        onWorkspaceChange(workspace);
        setShowWorkspaces(false);
    };

    const handleNewWorkspace = () => {
        const name = prompt('Enter workspace name:');
        if (name) {
            const newWorkspace = workspaceService.createWorkspace({ name, description: '' });
            setWorkspaces(workspaceService.getWorkspaces());
            handleWorkspaceChange(newWorkspace);
        }
    };

    return (
        <div style={{
            height: '48px',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: '16px'
        }}>
            {/* Logo/Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '16px' }}>
                <div style={{
                    width: '28px',
                    height: '28px',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    borderRadius: 'var(--radius-md)'
                }}></div>
                <span style={{ fontSize: '16px', fontWeight: 600 }}>API Tester</span>
            </div>

            {/* Workspace Selector */}
            <div style={{ position: 'relative' }}>
                <button
                    onClick={() => setShowWorkspaces(!showWorkspaces)}
                    style={{
                        padding: '6px 12px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--text-primary)'
                    }}
                >
                    <span>📁</span>
                    <span>{activeWorkspace?.name || 'My Workspace'}</span>
                    <span style={{ fontSize: '10px' }}>▼</span>
                </button>

                {showWorkspaces && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        marginTop: '4px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-lg)',
                        minWidth: '200px',
                        zIndex: 1000
                    }}>
                        {workspaces.map(workspace => (
                            <div
                                key={workspace.id}
                                onClick={() => handleWorkspaceChange(workspace)}
                                style={{
                                    padding: '8px 12px',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    backgroundColor: workspace.id === activeWorkspace?.id ? 'var(--bg-hover)' : 'transparent',
                                    borderBottom: '1px solid var(--border-color)'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--bg-hover)'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = workspace.id === activeWorkspace?.id ? 'var(--bg-hover)' : 'transparent'}
                            >
                                {workspace.name}
                            </div>
                        ))}
                        <div
                            onClick={handleNewWorkspace}
                            style={{
                                padding: '8px 12px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                color: 'var(--accent-primary)',
                                fontWeight: 600
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--bg-hover)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            + New Workspace
                        </div>
                    </div>
                )}
            </div>

            {/* Search Bar */}
            <div style={{ flex: 1, maxWidth: '400px' }}>
                <input
                    type="text"
                    placeholder="Search requests..."
                    style={{
                        width: '100%',
                        padding: '6px 12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '13px'
                    }}
                />
            </div>

            {/* Action Buttons */}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                    onClick={onImport}
                    style={{
                        padding: '6px 16px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                        color: 'var(--text-primary)'
                    }}
                >
                    Import
                </button>

                <button
                    onClick={onSettings}
                    style={{
                        padding: '6px 12px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '18px',
                        color: 'var(--text-secondary)'
                    }}
                >
                    ⚙️
                </button>
            </div>
        </div>
    );
}

export default TopNav;
