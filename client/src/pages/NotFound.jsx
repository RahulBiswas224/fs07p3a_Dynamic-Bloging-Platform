// client/src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Page Not Found');

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <h1 className="text-9xl font-extrabold text-indigo-100 tracking-widest mb-4">404</h1>
      <div className="bg-indigo-600 text-white px-2 text-sm rounded rotate-12 absolute mb-20 shadow-sm">
        Page Not Found
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">We lost this page</h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        The story you are looking for doesn't exist, has been removed, or is temporarily unavailable.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
      >
        Return Home
      </Link>
    </div>
  );
};

export default NotFound;