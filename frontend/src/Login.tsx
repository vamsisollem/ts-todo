import React, { useState } from 'react'

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:3000/${isSignUp ? 'signup' : 'login'}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies
        body: JSON.stringify({ email, password }),
      });
      
      if (response.ok) {
        window.location.reload();
      } else {
        console.error('Authentication failed');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className='flex flex-col items-center justify-evenly min-h-screen bg-gray-100 p-16'>
        <h1 className='text-8xl font-bold bg-gradient-to-r from-[#00f5a0] to-[#00d9f5] bg-clip-text text-transparent flex justify-self-start'>TODO-LIST</h1>
      <div className='bg-white p-8 rounded-lg shadow-md w-96'>
        <h1 className='text-2xl font-bold text-center mb-6'>
          {isSignUp ? 'Sign Up' : 'Login'}
        </h1>
        
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none'
              required
            />
          </div>
          
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none'
              required
            />
          </div>
          
          <button
            type="submit"
            className='w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors'
          >
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>
        
        <p className='text-center mt-4 text-sm text-gray-600'>
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className='ml-1 text-blue-500 hover:underline'
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
