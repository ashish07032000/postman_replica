import React, { useState } from 'react';
import storageService from '../services/storageService';
import { parseCurl, isValidCurl } from '../utils/curlParser';

function CollectionManager({ onClose, onImport }) {
    const [curlInput, setCurlInput] = useState('');

    const handleExportAll = () => {
        const collections = storageService.getCollections();
        const dataStr = JSON.stringify(collections, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `api-tester-collections-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleExportCollection = (collection) => {
        const dataStr = JSON.stringify(collection, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${collection.name.replace(/[^a-z0-9]/gi, '_')}-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);

                // Check if it's a single collection or array of collections
                if (Array.isArray(imported)) {
                    // Multiple collections
                    imported.forEach(collection => {
                        if (collection.name && collection.requests) {
                            storageService.addCollection({
                                ...collection,
                                id: Date.now().toString() + Math.random()
                            });
                        }
                    });
                    alert(`Successfully imported ${imported.length} collection(s)!`);
                } else if (imported.name && imported.requests) {
                    // Single collection
                    storageService.addCollection({
                        ...imported,
                        id: Date.now().toString()
                    });
                    alert('Collection imported successfully!');
                } else {
                    alert('Invalid collection format!');
                }

                if (onImport) onImport();
            } catch (error) {
                alert('Error importing collection: ' + error.message);
            }
        };
        reader.readAsText(file);
    };

    const handleImportCurl = () => {
        if (!curlInput.trim()) {
            alert('Please paste a cURL command');
            return;
        }

        try {
            if (!isValidCurl(curlInput)) {
                alert('Invalid cURL command. Make sure it starts with "curl"');
                return;
            }

            const parsedRequest = parseCurl(curlInput);

            // Create a new request from the parsed cURL
            const newRequest = {
                id: Date.now().toString(),
                name: `Imported from cURL`,
                ...parsedRequest
            };

            // Trigger the import callback with the parsed request
            if (onImport) {
                onImport(newRequest);
            }

            setCurlInput('');
            alert('cURL command imported successfully!');
        } catch (error) {
            alert('Error parsing cURL: ' + error.message);
        }
    };

    const collections = storageService.getCollections();

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: 'var(--bg-primary)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                maxWidth: '500px',
                width: '90%',
                maxHeight: '80vh',
                overflow: 'auto',
                boxShadow: 'var(--shadow-xl)'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px'
                }}>
                    <h2 style={{ margin: 0, fontSize: '18px' }}>Import/Export Collections</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '24px',
                            cursor: 'pointer',
                            color: 'var(--text-secondary)'
                        }}
                    >
                        ×
                    </button>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                        Import Collections
                    </h3>
                    <input
                        type="file"
                        accept=".json"
                        onChange={handleImport}
                        style={{ display: 'none' }}
                        id="import-file"
                    />
                    <label htmlFor="import-file">
                        <button
                            className="btn btn-primary"
                            onClick={() => document.getElementById('import-file').click()}
                            style={{ width: '100%' }}
                        >
                            📥 Import from JSON File
                        </button>
                    </label>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                        Import from cURL
                    </h3>
                    <textarea
                        placeholder="Paste your cURL command here...&#10;&#10;Example:&#10;curl -X POST https://api.example.com/users \&#10;  -H 'Content-Type: application/json' \&#10;  -d '{&quot;name&quot;:&quot;John&quot;}'"
                        value={curlInput}
                        onChange={(e) => setCurlInput(e.target.value)}
                        style={{
                            width: '100%',
                            minHeight: '120px',
                            padding: '12px',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: 'var(--bg-primary)',
                            color: 'var(--text-primary)',
                            fontFamily: 'monospace',
                            fontSize: '12px',
                            resize: 'vertical',
                            marginBottom: '8px'
                        }}
                    />
                    <button
                        className="btn btn-primary"
                        onClick={handleImportCurl}
                        style={{ width: '100%' }}
                        disabled={!curlInput.trim()}
                    >
                        📋 Import cURL Command
                    </button>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                        Export All Collections
                    </h3>
                    <button
                        className="btn btn-primary"
                        onClick={handleExportAll}
                        style={{ width: '100%' }}
                        disabled={collections.length === 0}
                    >
                        📤 Export All ({collections.length})
                    </button>
                </div>

                <div>
                    <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                        Export Individual Collections
                    </h3>
                    {collections.length === 0 ? (
                        <p style={{ color: 'var(--text-tertiary)', fontSize: '13px', textAlign: 'center' }}>
                            No collections to export
                        </p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {collections.map(collection => (
                                <div
                                    key={collection.id}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '8px 12px',
                                        backgroundColor: 'var(--bg-secondary)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--border-color)'
                                    }}
                                >
                                    <span style={{ fontSize: '13px' }}>
                                        {collection.name} ({collection.requests?.length || 0} requests)
                                    </span>
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => handleExportCollection(collection)}
                                        style={{ padding: '4px 12px', fontSize: '12px' }}
                                    >
                                        Export
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CollectionManager;
