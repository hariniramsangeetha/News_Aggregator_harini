import { Link } from 'react-router-dom';
import { NewspaperIcon, BookmarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <NewspaperIcon className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-900">NewsHub</span>
            </Link>
          </div>

          <div className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 flex items-center space-x-1">
              <NewspaperIcon className="h-5 w-5" />
              <span>Headlines</span>
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-blue-600 flex items-center space-x-1">
              <MagnifyingGlassIcon className="h-5 w-5" />
              <span>Search</span>
            </Link>
            <Link to="/saved" className="text-gray-700 hover:text-blue-600 flex items-center space-x-1">
              <BookmarkIcon className="h-5 w-5" />
              <span>Saved</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}