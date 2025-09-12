// src/Main.jsx
import { getAuth, signOut } from 'firebase/auth';
import { app } from '../firebase';
import { useAuth } from '../context/AuthContext';
const Main = () => {
  const auth = getAuth(app);
  const { user } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow-md text-center">
        <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
        <p className="mb-4">You are logged in as: {user.email}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Main;