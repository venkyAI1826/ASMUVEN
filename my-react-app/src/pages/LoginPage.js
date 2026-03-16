import React from 'react';
import './LoginPage.css';
import Body from '../components/body/Body';

function LoginPage() {
  return (
    <Body>
      <div className="login-page container">
      <h2>Login</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" placeholder="name@example.com" />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" />
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
      </div>
    </Body>
  );
}

export default LoginPage;
