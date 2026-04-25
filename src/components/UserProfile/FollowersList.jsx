import React from 'react';

export function FollowersList({ followers }) {
  if (!followers || followers.length === 0) return <p>No followers found.</p>;

  return (
    <div className="followers-list">
      <h3>Followers</h3>
      <ul>
        {followers.map(follower => (
          <li key={follower.id}>
            <img src={follower.avatar_url} alt={`${follower.login}'s avatar`} width="30" />
            <a href={follower.html_url} target="_blank" rel="noopener noreferrer">
              {follower.login}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
