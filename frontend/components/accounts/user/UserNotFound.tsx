
import React from 'react';
import { FaUser } from 'react-icons/fa';

const UserNotFound = () => {
    return (
           <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950/30 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          
          <div className="text-center py-20">
            <FaUser className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Пользователь не найден</h2>
            <p className="text-gray-400">Пользователь не существует</p>
          </div>
        </div>
      </div>
    );
}

export default UserNotFound;

