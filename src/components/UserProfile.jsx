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

                const postsPromise = fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
                    .then(res => {
                        if (!res.ok) throw new Error(`Failed to fetch posts. Status: ${res.status}`);
                        return res.json();
                    });

                const weatherPromise = fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`)
                    .then(res => {
                        if (!res.ok) throw new Error(`Failed to fetch weather. Status: ${res.status}`);
                        return res.json();
                    });

                const [postsData, weatherData] = await Promise.all([postsPromise, weatherPromise]);

                setPosts(postsData);
                setWeather(weatherData);

            } catch (err) {
                setError(err.message);
                console.error("Error fetching profile data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfileData();
    }, [user]); 

    if (isLoading) {
        return (
            <div className="flex-1 p-8 bg-gray-50 rounded-lg shadow-inner flex items-center justify-center">
                <p className="text-gray-500 text-lg animate-pulse">Loading profile...</p>
            </div>
        );
    }
    
    if (error) {
        return (
             <div className="flex-1 p-8 bg-red-50 rounded-lg shadow-inner flex flex-col items-center justify-center text-center">
                <p className="text-red-600 font-semibold">Error muncul</p>
                <p className="text-red-500 mt-1">{error}</p>
            </div>
        );
    } return (
        <div className="flex-1 p-6 md:p-8 bg-white rounded-lg shadow-lg overflow-y-auto">
            <div className="pb-4 border-b border-gray-200 mb-6">
                <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-lg text-indigo-600">Username : @{user.username}</p>
                <p className="text-md text-gray-500 mt-1">Email : {user.email}</p>
            </div>

            {weather && (
                <div className="mb-8 bg-indigo-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Cuaca sekarang</h3>
                    <p className="text-3xl font-bold text-gray-900">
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

export default UserProfile;