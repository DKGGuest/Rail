import { Button } from 'antd';
import React from 'react';

/**
 * DKG_Btn — Primary action button, styled with Sleeper Vendor design.
 * Preserves all original props: text, children, onClick, htmlType, className, disabled
 */
const Btn = ({ text, children, onClick, htmlType, className, disabled }) => {
  return (
    <Button
      disabled={disabled}
      htmlType={htmlType || 'button'}
      onClick={onClick}
      type="primary"
      className={className}
      style={{
        background: disabled ? '#e2e8f0' : '#21808d',
        color: disabled ? '#94a3b8' : '#ffffff',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 600,
        fontSize: '0.8125rem',
        height: '40px',
        padding: '0 1.5rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
        letterSpacing: '0.02em',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: disabled ? 'none' : '0 4px 6px -1px rgba(33, 128, 141, 0.2), 0 2px 4px -1px rgba(33, 128, 141, 0.1)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(33, 128, 141, 0.3), 0 4px 6px -2px rgba(33, 128, 141, 0.15)';
          e.currentTarget.style.background = '#134252';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(33, 128, 141, 0.2), 0 2px 4px -1px rgba(33, 128, 141, 0.1)';
          e.currentTarget.style.background = '#21808d';
        }
      }}
    >
      {text ? text : children}
    </Button>
  );
};

export default Btn;
