import React, { useState } from 'react';

function KeyValueEditor({ data, onChange, placeholder = 'key' }) {
    const handleAdd = () => {
        onChange([...data, { key: '', value: '', enabled: true }]);
    };

    const handleChange = (index, field, value) => {
        const newData = [...data];
        newData[index][field] = value;
        onChange(newData);
    };

    const handleDelete = (index) => {
        const newData = data.filter((_, i) => i !== index);
        onChange(newData);
    };

    return (
        <div className="key-value-editor">
            {data.map((item, index) => (
                <div key={index} className="key-value-row">
                    <input
                        type="checkbox"
                        checked={item.enabled}
                        onChange={(e) => handleChange(index, 'enabled', e.target.checked)}
                    />
                    <input
                        type="text"
                        placeholder={placeholder}
                        value={item.key}
                        onChange={(e) => handleChange(index, 'key', e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="value"
                        value={item.value}
                        onChange={(e) => handleChange(index, 'value', e.target.value)}
                    />
                    <button
                        className="delete-row-btn"
                        onClick={() => handleDelete(index)}
                    >
                        ×
                    </button>
                </div>
            ))}
            <button className="add-row-btn" onClick={handleAdd}>
                + Add {placeholder}
            </button>
        </div>
    );
}

export default KeyValueEditor;
