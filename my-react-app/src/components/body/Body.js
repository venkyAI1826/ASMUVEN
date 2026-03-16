import React from 'react';
import './Body.css';

function Body({ children, className = '' }) {
  const bodyClassName = ['body-container', className].filter(Boolean).join(' ');

  return <div className={bodyClassName}>{children}</div>;
}

export default Body;
