import React, { useState, useEffect } from 'react';

const UserProfile = ({ user }) => {
    const [posts, setPosts] = useState([]);
    const [weather, setWeather] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) return;

        setIsLoading(true);
        setError(null);
        setPosts([]);
        setWeather(null);

        const fetchProfileData = async () => {
            try {
                const { lat, lng } = user.address.geo;

                const postsFetch = fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
                    .then(res => {
                        if (!res.ok) throw new Error(`gagal ambil post user Status: ${res.status}`);
                        return res.json();
                    });

                const cuacaFetch = fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`)
                    .then(res => {
                        if (!res.ok) throw new Error(`gagal ambil data cuaca Status: ${res.status}`);
                        return res.json();
                    });

                const [postsData, cuacaData] = await Promise.all([postsFetch, cuacaFetch]);

                setPosts(postsData);
                setWeather(cuacaData);

            } catch (err) {
                setError(err.message);
                console.error("Error saat fetch profile data ::::", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfileData();
    }, [user]);

    if (isLoading) {
        return (
            <div className="flex-1 p-8 bg-gray-50 rounded-lg shadow-inner flex items-center justify-center">
                <p className="text-blue-500 text-lg animate-pulse">Loading profile...</p>
            </div>
        );
    }
    
    if (error) {
        return (
             <div className="flex-1 p-8 bg-red-50 rounded-lg shadow-inner flex flex-col items-center justify-center text-center">
                <p className="text-red-600 font-semibold">ERRRORRR</p>
                <p className="text-red-500 mt-1">{error}</p>
            </div>
        );
    } 
    
    return (
        <div className="flex-1 p-6 md:p-8 bg-white rounded-lg shadow-lg overflow-y-auto">
            <div className="pb-4 border-b border-gray-200 mb-6">
                <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-lg text-blue-400">Username : {user.username}</p>
                <p className="text-md text-gray-400">Email : {user.email}</p>
            </div>

            {weather && (
                <div className="mb-8 bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold text-blue-700 mb-2">Cuaca sekarang</h3>
                    <p className="text-3xl font-bold text-blue-900">
                        {weather.current_weather.temperature}°C
                    </p>
                    <span className="text-sm text-gray-500">
                        Lokasi: {user.address.city}
                    </span>
                </div>
            )}

            <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">User Posts</h3>
                <ul className="space-y-3 list-disc list-inside">
                    {posts.map(post => (
                        <li key={post.id} className="text-gray-600 pl-2">
                            {post.title}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const UserList = ({ users, selectedUserId, onUserSelect }) => {
    return (
        <div className="w-full md:w-1/4 lg:w-1/5 p-4 bg-white border-r border-gray-200 overflow-y-auto transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 sticky top-0 bg-white py-2">Users</h2>
            <ul className="space-y-2">
                {users.map(user => (
                    <li key={user.id}>
                        <button
                            onClick={() => onUserSelect(user.id)}
                            className={`w-full text-left p-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                                selectedUserId === user.id
                                    ? 'bg-blue-800 text-white shadow-md'
                                    : 'bg-gray-100 text-gray-800 hover:bg-blue-200'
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

function App() {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isUserListVisible, setIsUserListVisible] = useState(true); 

    useEffect(() => {
        const fetchUsers = async () => {
            setIsLoading(true); 
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setUsers(data);
            } catch (e) {
                setError(e.message);
                console.error("Gagal fetch user:", e);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUsers();
    }, []);
    
    const selectedUser = users.find(user => user.id === selectedUserId);

    if (isLoading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-gray-100">
                <p className="text-xl text-blue-600 animate-pulse">Loading users...</p>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-red-50 text-center">
                <div>
                    <h1 className="text-2xl text-red-600 font-bold">Gagal load app</h1>
                    <p className="text-red-500 mt-2">{error}</p>
                </div>
            </div>
        );
    } 
    
    return (
        <div className="font-sans bg-gray-100">
            <header className="bg-white shadow-md p-4 flex items-center space-x-4">
                <button 
                  onClick={() => setIsUserListVisible(!isUserListVisible)}
                  className="p-2 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300"
                  aria-label="Toggle user list"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <h1 className="text-3xl font-bold text-blue-700">Dashboard</h1>
            </header>
            <main className="flex flex-col md:flex-row h-[calc(100vh-76px)]">
                {isUserListVisible && (
                    <UserList 
                        users={users} 
                        selectedUserId={selectedUserId}
                        onUserSelect={setSelectedUserId}
                    />
                )}
                <section className="flex-1 p-4 md:p-6 flex">
                    {selectedUser ? (
                        <UserProfile user={selectedUser} />
                    ) : (
                        <div className="w-full flex items-center justify-center bg-gray-50 rounded-lg shadow-inner">
                            <p className="text-blue-500 text-lg">Pilih user untuk melihat profile user</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;

