import React, { useState } from 'react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  const BusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-500 transition-transform duration-500 ease-in-out hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 16a6 6 0 0 1-6-6h12a6 6 0 0 1-6 6z"/>
      <path d="M12 11.5A1.5 1.5 0 0 1 10.5 10A1.5 1.5 0 0 1 12 8.5A1.5 1.5 0 0 1 13.5 10A1.5 1.5 0 0 1 12 11.5z"/>
    </svg>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'student' && password === 'password') {
      setMessage({ type: 'success', text: 'Login successful! Redirecting...' });
    
    } else {
      setMessage({ type: 'error', text: 'Invalid username or password.' });
    }
  };

  return (
    <>
      <style>{`
        @keyframes gradient-move {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      
      <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 animate-gradient-move bg-[length:400%_400%] transition-colors duration-500">
        <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 animate-fade-in-up transition-transform transform hover:-translate-y-2">
          <div className="flex flex-col items-center space-y-4">
            <BusIcon />
            <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">Bus Tracker</h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg text-center">Your journey starts here. Log in to track your bus in real time.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full px-5 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-gray-700 transition-all duration-300"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-5 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-gray-700 transition-all duration-300"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105"
            >
              Log In
            </button>
          </form>

          <div className="mt-6 flex justify-between items-center text-sm">
            <a href="#" className="font-semibold text-blue-600 hover:underline">Forgot Password?</a>
            <a href="#" className="font-semibold text-gray-600 dark:text-gray-400 hover:underline">Continue as Guest</a>
          </div>
          {message && (
            <div className={`mt-6 p-4 rounded-xl text-center transition-all duration-500 ${message.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200' : 'bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200'}`}>
              {message.text}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
