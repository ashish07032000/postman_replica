import React from 'react';

function TabManager({ tabs, activeTab, onTabChange, onTabClose, onNewTab }) {
    return (
        <div className="tab-bar">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    <span className={`request-method ${tab.method}`}>
                        {tab.method}
                    </span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {tab.name || 'New Request'}
                    </span>
                    <span
                        className="tab-close"
                        onClick={(e) => {
                            e.stopPropagation();
                            onTabClose(tab.id);
                        }}
                    >
                        ×
                    </span>
                </button>
            ))}
            <button className="new-tab-btn" onClick={onNewTab}>
                +
            </button>
        </div>
    );
}

export default TabManager;
