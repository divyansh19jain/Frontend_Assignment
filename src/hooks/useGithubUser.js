import { useState, useEffect } from 'react';

export function useGithubUser(username) {
  const [user, setUser] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    let isMounted = true;
    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("User not found");
        
        const userData = await userRes.json();
        
        let followersData = [];
        if (userData.followers_url) {
          const followersRes = await fetch(userData.followers_url);
          if (followersRes.ok) {
            followersData = await followersRes.json();
          }
        }
        
        if (isMounted) {
          setUser(userData);
          setFollowers(followersData);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false; // cleanup to prevent race conditions
    };
  }, [username]);

  return { user, followers, loading, error };
}
