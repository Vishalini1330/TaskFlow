import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      'http://localhost:5000/api/auth/login',
      formData
    );

    localStorage.setItem('token', res.data.token);

    navigate('/dashboard');
  };

  return (
    <div className='flex items-center justify-center h-screen'>
      <form
        onSubmit={handleSubmit}
        className='bg-white shadow-lg p-8 rounded w-96'
      >
        <h1 className='text-2xl font-bold mb-5'>Login</h1>

        <input
          type='email'
          name='email'
          placeholder='Email'
          className='border p-2 w-full mb-3'
          onChange={handleChange}
        />

        <input
          type='password'
          name='password'
          placeholder='Password'
          className='border p-2 w-full mb-3'
          onChange={handleChange}
        />

        <button className='bg-blue-500 text-white p-2 w-full'>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;