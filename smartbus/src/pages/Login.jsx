import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [rollNumber, setRollNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rollNumber, password }),
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message || 'Login failed');

            localStorage.setItem('user', JSON.stringify(data.user));
            setUser(data.user);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800">
            <div className="p-8 bg-gray-800 rounded-2xl shadow-xl w-96 border border-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-100">Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-gray-300 mb-1">Roll Number</label>
                        <input
                            type="text"
                            value={rollNumber}
                            onChange={(e) => setRollNumber(e.target.value)}
                            placeholder="Enter your roll number"
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-100"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-100"
                            required
                        />
                    </div>
                    {error && <p className="text-red-400 mb-4">{error}</p>}
                    <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg">Login</button>
                </form>
                <div className="mt-4 text-center">
                    <Link to="/register" className="text-blue-400 text-sm hover:underline">Create an account</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
