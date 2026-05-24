import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // simple validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required');
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        'http://localhost:5000/api/auth/register',
        formData
      );

      setLoading(false);

      alert('Registration successful!');
      navigate('/');
    } catch (err) {
      setLoading(false);
      setError(
        err.response?.data?.message || 'Something went wrong'
      );
    }
  };

  return (
    <div className='flex items-center justify-center h-screen bg-gray-100'>
      <form
        onSubmit={handleSubmit}
        className='bg-white shadow-lg p-8 rounded w-96'
      >
        <h1 className='text-2xl font-bold mb-5'>Register</h1>

        {error && (
          <p className='text-red-500 mb-3 text-sm'>{error}</p>
        )}

        <input
          type='text'
          name='name'
          placeholder='Name'
          className='border p-2 w-full mb-3'
          onChange={handleChange}
        />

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

        <button
          disabled={loading}
          className='bg-green-500 text-white p-2 w-full'
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
}

export default Register;