import { Link } from 'react-router-dom';

const Dashboard = () => {
  const buttons = [
    { title: 'Bus Search', path: '/search' },
    { title: 'Bus Seat Book', path: '/book' },
    { title: 'Bus Track', path: '/track' },
    { title: 'My Booked Seats', path: '/my-booked-seats' },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <h2 className="text-3xl font-bold mb-8 text-white">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-lg">
        {buttons.map((button) => (
          <Link
            key={button.path}
            to={button.path}
            className="
              p-6 bg-gray-800 rounded-lg shadow-md
              hover:bg-gray-700 hover:shadow-xl
              hover:scale-105 transition-all duration-300
              text-center
            "
          >
            <h3 className="text-xl font-semibold text-blue-400">
              {button.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;