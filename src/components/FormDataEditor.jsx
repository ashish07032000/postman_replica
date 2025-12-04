import React from 'react';

function FormDataEditor({ data = [], onChange }) {
    const addRow = () => {
        onChange([...data, { key: '', value: '', type: 'text', file: null, enabled: true }]);
    };

    const updateRow = (index, field, value) => {
        const newData = [...data];
        newData[index] = { ...newData[index], [field]: value };
        onChange(newData);
    };

    const deleteRow = (index) => {
        onChange(data.filter((_, i) => i !== index));
    };

    const handleFileChange = (index, event) => {
        const file = event.target.files[0];
        if (file) {
            const newData = [...data];
            newData[index] = { ...newData[index], file, value: file.name };
            onChange(newData);
        }
    };

    return (
        <div className="form-data-editor">
            <div className="key-value-editor">
                {data.map((row, index) => (
                    <div key={index} className="form-data-row">
                        <input
                            type="checkbox"
                            checked={row.enabled}
                            onChange={(e) => updateRow(index, 'enabled', e.target.checked)}
                        />
                        <input
                            type="text"
                            placeholder="Key"
                            value={row.key}
                            onChange={(e) => updateRow(index, 'key', e.target.value)}
                        />
                        <select
                            value={row.type || 'text'}
                            onChange={(e) => updateRow(index, 'type', e.target.value)}
                            className="type-select"
                        >
                            <option value="text">Text</option>
                            <option value="file">File</option>
                        </select>
                        {row.type === 'file' ? (
                            <div className="file-input-wrapper">
                                <input
                                    type="file"
                                    id={`file-${index}`}
                                    onChange={(e) => handleFileChange(index, e)}
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor={`file-${index}`} className="file-input-label">
                                    {row.file ? row.file.name : 'Choose File'}
                                </label>
                                {row.file && (
                                    <span className="file-size">
                                        ({(row.file.size / 1024).toFixed(2)} KB)
                                    </span>
                                )}
                            </div>
                        ) : (
                            <input
                                type="text"
                                placeholder="Value"
                                value={row.value || ''}
                                onChange={(e) => updateRow(index, 'value', e.target.value)}
                            />
                        )}
                        <button
                            className="delete-row-btn"
                            onClick={() => deleteRow(index)}
                        >
                            ✕
                        </button>
                    </div>
                ))}
                <button className="add-row-btn" onClick={addRow}>
                    + Add Row
                </button>
            </div>
        </div>
    );
}

export default FormDataEditor;
