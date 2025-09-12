// src/components/MainLayout.jsx
import Navbar from './Navbar';

const MainLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className="container mx-auto p-4">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;