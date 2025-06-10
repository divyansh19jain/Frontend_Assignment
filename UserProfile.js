import React, { useState, useEffect } from 'react';

function UserProfile({ username }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.github.com/users/${username}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("User not found");
        }
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [username]); // A subtle bug is here if username prop changes often

  if (loading) {
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="user-profile">
      <img src={user.avatar_url} alt={`${user.name}'s avatar`} width="100" />
      <h1>{user.name}</h1>
      <p>@{user.login}</p>
      <p>{user.bio}</p>
      <p>Followers: {user.followers} | Following: {user.following}</p>
    </div>
  );
}

export default UserProfile;
