import React from 'react';

/**
 * DKG_Tab — Module/Duty card tab
 * Matches Sleeper Vendor's ie-tab-card design language.
 */
const Tab = ({ icon, title, onClick, key, isActive = false, className = '' }) => {
  return (
    <div
      key={key}
      onClick={onClick}
      className={`dkg-premium-card ${className} ${isActive ? 'active-premium' : ''}`}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: '1.25rem',
        cursor: 'pointer',
        padding: '1.5rem 1.75rem',
        minHeight: '80px',
        ...(isActive && {
          background: 'rgba(34, 197, 94, 0.08) !important',
          borderColor: '#22c55e !important',
          color: '#15803d',
          boxShadow: '0 8px 20px -4px rgba(34, 197, 94, 0.2)',
          transform: 'translateY(-2px)',
        })
      }}
    >
      <span
        className="duty-tab-icon"
        style={{
          fontSize: '2rem',
          color: isActive ? '#22c55e' : '#13343b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          lineHeight: 1.2,
          color: 'inherit',
          textAlign: 'left',
          flexGrow: 1,
        }}
      >
        {title}
      </div>
    </div>
  );
};

export default Tab;
