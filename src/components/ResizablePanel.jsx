import React, { useState, useRef, useEffect } from 'react';

function ResizablePanel({ children, defaultHeight = 50 }) {
    const [height, setHeight] = useState(defaultHeight);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging || !containerRef.current) return;

            const container = containerRef.current.parentElement;
            const containerRect = container.getBoundingClientRect();
            const newHeight = ((containerRect.bottom - e.clientY) / containerRect.height) * 100;

            // Constrain between 20% and 80%
            if (newHeight >= 20 && newHeight <= 80) {
                setHeight(newHeight);
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    return (
        <>
            <div
                ref={containerRef}
                style={{
                    height: `${height}%`,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    position: 'relative'
                }}
            >
                {/* Resize handle */}
                <div
                    onMouseDown={() => setIsDragging(true)}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        cursor: 'ns-resize',
                        backgroundColor: isDragging ? 'var(--accent-primary)' : 'transparent',
                        zIndex: 100,
                        transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                        if (!isDragging) {
                            e.target.style.backgroundColor = 'var(--border-hover)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (!isDragging) {
                            e.target.style.backgroundColor = 'transparent';
                        }
                    }}
                >
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '40px',
                            height: '4px',
                            borderRadius: '2px',
                            backgroundColor: 'var(--text-tertiary)'
                        }}
                    />
                </div>
                {children}
            </div>
        </>
    );
}

export default ResizablePanel;
