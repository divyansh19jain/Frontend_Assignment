import React from 'react';
import { useGithubUser } from '../../hooks/useGithubUser';
import { FollowersList } from './FollowersList';
import './UserProfile.css';

function UserProfile({ username }) {
  const { user, followers, loading, error } = useGithubUser(username);

  if (loading) return <div className="user-profile loading" data-testid="loading">Loading profile...</div>;
  if (error) return <div className="user-profile error" data-testid="error">Error: {error}</div>;
  if (!user) return null;

  return (
    <div className="user-profile" data-testid="profile-container">
      <div className="profile-header">
        <img src={user.avatar_url} alt={`${user.name || user.login}'s avatar`} width="100" />
        <div>
          <h1>{user.name || user.login}</h1>
          <p>@{user.login}</p>
          <p>{user.bio}</p>
          <p>Followers: {user.followers} | Following: {user.following}</p>
        </div>
      </div>
      <FollowersList followers={followers} />
    </div>
  );
}

export default UserProfile;
