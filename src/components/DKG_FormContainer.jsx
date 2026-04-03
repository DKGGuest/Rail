import React from 'react';

const FormContainer = ({ children, className }) => {
  return (
    <div
      className={`dkg-form-container bg-white p-4 md:p-8 w-full min-h-screen ${className || ''}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}
    >
      {children}
    </div>
  );
};

export default FormContainer;
