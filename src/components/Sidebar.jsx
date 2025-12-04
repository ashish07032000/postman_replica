import React, { useState, useEffect } from 'react';
import storageService from '../services/storageService';
import CollectionManager from './CollectionManager';

function Sidebar({ activeTab, onTabChange, onRequestSelect, onNewRequest }) {
    const [collections, setCollections] = useState([]);
    const [history, setHistory] = useState([]);
    const [environments, setEnvironments] = useState([]);
    const [selectedEnvironment, setSelectedEnvironment] = useState(null);
    const [expandedCollections, setExpandedCollections] = useState(new Set());
    const [showImportExport, setShowImportExport] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setCollections(storageService.getCollections());
        setHistory(storageService.getHistory());
        setEnvironments(storageService.getEnvironments());
    };

    const toggleCollection = (collectionId) => {
        const newExpanded = new Set(expandedCollections);
        if (newExpanded.has(collectionId)) {
            newExpanded.delete(collectionId);
        } else {
            newExpanded.add(collectionId);
        }
        setExpandedCollections(newExpanded);
    };

    const handleNewCollection = () => {
        const name = prompt('Enter collection name:');
        if (name) {
            const newCollection = {
                id: Date.now().toString(),
                name,
                requests: []
            };
            storageService.addCollection(newCollection);
            loadData();
        }
    };

    const handleDeleteCollection = (e, collectionId) => {
        e.stopPropagation();
        if (window.confirm('Delete this collection?')) {
            storageService.deleteCollection(collectionId);
            loadData();
        }
    };

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h1>
                    <div className="logo"></div>
                    API Tester
                </h1>
            </div>

            <div className="sidebar-tabs">
                <button
                    className={`sidebar-tab ${activeTab === 'collections' ? 'active' : ''}`}
                    onClick={() => onTabChange('collections')}
                >
                    Collections
                </button>
                <button
                    className={`sidebar-tab ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => onTabChange('history')}
                >
                    History
                </button>
                <button
                    className={`sidebar-tab ${activeTab === 'environments' ? 'active' : ''}`}
                    onClick={() => onTabChange('environments')}
                >
                    Env
                </button>
            </div>

            <div className="sidebar-content">
                {activeTab === 'collections' && (
                    <div className="collection-list">
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                            <button className="add-row-btn" onClick={handleNewCollection} style={{ flex: 1 }}>
                                + New Collection
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowImportExport(true)}
                                style={{ padding: '8px 12px', fontSize: '12px', whiteSpace: 'nowrap' }}
                            >
                                📦 Import/Export
                            </button>
                        </div>
                        {collections.map(collection => (
                            <div key={collection.id}>
                                <div
                                    className="collection-item"
                                    onClick={() => toggleCollection(collection.id)}
                                >
                                    <span>{expandedCollections.has(collection.id) ? '▼' : '▶'}</span>
                                    <span className="collection-name">{collection.name}</span>
                                    <button
                                        className="delete-row-btn"
                                        onClick={(e) => handleDeleteCollection(e, collection.id)}
                                    >
                                        ×
                                    </button>
                                </div>
                                {expandedCollections.has(collection.id) && collection.requests?.map(request => (
                                    <div
                                        key={request.id}
                                        className="request-item"
                                        onClick={() => onRequestSelect(request)}
                                    >
                                        <span className={`request-method ${request.method}`}>
                                            {request.method}
                                        </span>
                                        <span className="request-name">{request.name || request.url}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'history' && (
                    <div className="history-list">
                        {history.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">📜</div>
                                <div className="empty-state-text">No history yet</div>
                                <div className="empty-state-subtext">Your requests will appear here</div>
                            </div>
                        ) : (
                            history.map((item, index) => (
                                <div
                                    key={index}
                                    className="history-item"
                                    onClick={() => onRequestSelect(item)}
                                >
                                    <div className="history-meta">
                                        <span className={`request-method ${item.method}`}>
                                            {item.method}
                                        </span>
                                        <span className="history-url">{item.url}</span>
                                    </div>
                                    <div className="history-time">{formatTime(item.timestamp)}</div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {activeTab === 'environments' && (
                    <div>
                        <div className="environment-selector">
                            <select
                                value={selectedEnvironment || ''}
                                onChange={(e) => setSelectedEnvironment(e.target.value || null)}
                            >
                                <option value="">No Environment</option>
                                {environments.map(env => (
                                    <option key={env.id} value={env.id}>
                                        {env.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <button className="add-row-btn" onClick={() => {
                            const name = prompt('Enter environment name:');
                            if (name) {
                                storageService.addEnvironment({
                                    id: Date.now().toString(),
                                    name,
                                    variables: []
                                });
                                loadData();
                            }
                        }}>
                            + New Environment
                        </button>
                    </div>
                )}
            </div>

            {showImportExport && (
                <CollectionManager
                    onClose={() => setShowImportExport(false)}
                    onImport={(parsedRequest) => {
                        if (parsedRequest && parsedRequest.url) {
                            // This is a cURL import - pass it to parent to create a new tab
                            onRequestSelect(parsedRequest);
                            setShowImportExport(false);
                        } else {
                            // This is a JSON collection import - just reload data
                            loadData();
                            setShowImportExport(false);
                        }
                    }}
                />
            )}
        </div>
    );
}

export default Sidebar;
