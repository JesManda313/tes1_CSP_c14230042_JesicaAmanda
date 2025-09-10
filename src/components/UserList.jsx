import React from 'react';

const UserList = ({ users, selectedUserId, onUserSelect }) => {
    return (
        <div className="w-full md:w-1/3 p-4 bg-white border-r border-gray-200 overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 sticky top-0 bg-white py-2">Users</h2>
            <ul className="space-y-2">
                {users.map(user => (
                    <li key={user.id}>
                        <button
                            onClick={() => onUserSelect(user.id)}
                            className={`w-full text-left p-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                                selectedUserId === user.id
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {user.name}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;