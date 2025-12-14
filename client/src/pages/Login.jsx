// client/src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.msg || 'Login failed');
      }

      // Save to LocalStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      
      alert('Login Successful! Redirecting...');
      
      // FIX: Force a full page reload to ensure Dashboard sees the new role
      window.location.href = '/'; 

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    // ENHANCEMENT: Soft background, high contrast font
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
      
      {/* CARD ENHANCEMENT: Wider, rounded-xl, deep shadow */}
      <div className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-sm transition duration-300 hover:shadow-3xl">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-indigo-700">
          Welcome Back 🗝️
        </h2>
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 mb-5 rounded-lg text-sm text-center border border-red-200 transition duration-300">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit}>
          {/* Email Input Group */}
          <div className="mb-5">
            <label className="block text-gray-700 text-sm font-semibold mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              // ENHANCEMENT: Rounded input, focus ring matches primary color
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              required
            />
          </div>
          
          {/* Password Input Group */}
          <div className="mb-7">
            <label className="block text-gray-700 text-sm font-semibold mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={onChange}
              // ENHANCEMENT: Rounded input, focus ring matches primary color
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              required
            />
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            // ENHANCEMENT: Primary color (Indigo), strong hover and shadow
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold shadow-lg hover:bg-indigo-700 transition duration-200 transform hover:scale-[1.01]"
          >
            Sign In
          </button>
        </form>
        
        {/* Registration Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? 
          <Link to="/register" className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline ml-1 transition duration-150">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;