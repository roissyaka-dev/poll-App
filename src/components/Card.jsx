import React from 'react';

const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`glass ${className}`}
            style={{
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                ...props.style
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
