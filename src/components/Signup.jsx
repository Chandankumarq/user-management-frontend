import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signup, clearError } from '../store/authSlice';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector(state => state.auth);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [passwordErrors, setPasswordErrors] = useState([]);
  const [touched, setTouched] = useState({});

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const validatePassword = (password) => {
    const errors = [];
    
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      errors.push('1 uppercase letter');
    }
    
    if (!/(?=.*\d)/.test(password)) {
      errors.push('1 number');
    }
    
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      errors.push('1 special character (@$!%*?&)');
    }
    
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'password') {
      setPasswordErrors(validatePassword(value));
    }
  };

  const handleBlur = (e) => {
    setTouched({
      ...touched,
      [e.target.name]: true
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (passwordErrors.length > 0) {
      alert('Please fix password errors');
      return;
    }

    dispatch(signup({
      name: formData.name,
      email: formData.email,
      password: formData.password
    })).then((result) => {
      if (!result.error) {
        alert('Account created successfully! Please login.');
        navigate('/login');
      }
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Your Account</h2>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a password"
              required
            />
            {touched.password && passwordErrors.length > 0 && (
              <div className="password-errors">
                <small>Password must contain:</small>
                <ul>
                  {passwordErrors.map((error, index) => (
                    <li key={index} className="error">{error}</li>
                  ))}
                </ul>
              </div>
            )}
            {touched.password && passwordErrors.length === 0 && formData.password && (
              <small className="success">Password meets all requirements</small>
            )}
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm your password"
              required
            />
            {touched.confirmPassword && formData.confirmPassword && formData.password !== formData.confirmPassword && (
              <small className="error">Passwords do not match</small>
            )}
          </div>

          <button type="submit" disabled={isLoading} className="auth-button">
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-links">
          <span>Already have an account? <Link to="/login">Login</Link></span>
        </div>
      </div>
    </div>
  );
};

export default Signup;