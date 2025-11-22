import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-gradient-to-r from-violet-600 to-pink-500 hover:shadow-neon text-white border border-transparent",
        secondary: "bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-sm",
        outline: "border border-violet-500 text-violet-400 hover:bg-violet-500/10",
        ghost: "text-muted hover:text-white hover:bg-white/5"
    };

    // Since we are using vanilla CSS classes defined in index.css/design-system.css mostly, 
    // but here I used some utility-like class names. 
    // Wait, I should stick to my design system classes or inline styles if I didn't define utilities.
    // I defined variables but not a full utility class system like Tailwind.
    // I should use style objects or className with my custom CSS.
    // However, for speed in this "premium" request, I might have mixed in some tailwind-like thinking.
    // But I don't have tailwind installed.
    // I MUST use standard CSS classes.

    // Let's rewrite to use the design system classes I created or inline styles/modules.
    // I'll use a combination of style objects and the classes I defined in design-system.css

    const getVariantStyle = () => {
        switch (variant) {
            case 'primary': return { background: 'var(--gradient-main)', color: 'white', boxShadow: 'var(--shadow-md)' };
            case 'secondary': return { background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' };
            case 'outline': return { border: '1px solid var(--primary)', color: 'var(--primary)', background: 'transparent' };
            case 'ghost': return { background: 'transparent', color: 'var(--text-muted)' };
            default: return {};
        }
    };

    return (
        <button
            className={`btn ${className}`}
            style={{
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'var(--transition-normal)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                border: 'none',
                ...getVariantStyle(),
                ...props.style
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
