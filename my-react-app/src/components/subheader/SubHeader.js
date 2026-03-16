import React from 'react';
import './SubHeader.css';

function SubHeader() {
  return (
    <nav className="subheader">
      <div className="container-fluid px-0 d-flex align-items-center">
        <div className="scrolling-text">this my company</div>
      </div>
    </nav>
  );
}

export default SubHeader;