import React from 'react';

const FormContainer = ({ children, className }) => {
  return (
    <div
      className={`form-section-card ${className || ''}`}
    >
      {children}
    </div>
  );
};

export default FormContainer;
