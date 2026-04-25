import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import UserProfile from './UserProfile';

// Configure a global mock for fetch
beforeEach(() => {
  global.fetch = vi.fn();
});

describe('UserProfile Component', () => {
  it('renders loading state initially', async () => {
    // Delay resolution to ensure we capture the loading state
    fetch.mockImplementationOnce(() => new Promise(resolve => setTimeout(() => resolve({
      ok: true, json: async () => ({})
    }), 100)));
    
    render(<UserProfile username="testuser" />);
    
    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });

  it('renders error state when API fails', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
    }); // User data API fails
    
    render(<UserProfile username="testuser" />);
    
    await waitFor(() => {
      expect(screen.getByTestId('error')).toBeInTheDocument();
      expect(screen.getByText(/User not found/i)).toBeInTheDocument();
    });
  });

  it('renders user details and followers list correctly on success', async () => {
    // Mock user response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        name: "Test User",
        login: "testuser",
        bio: "Test bio",
        followers: 10,
        following: 5,
        avatar_url: "http://example.com/avatar.jpg",
        followers_url: "http://example.com/followers"
      })
    });
    
    // Mock followers response containing one follower
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ([
        { id: 1, login: "follower1", avatar_url: "http://example.com/f1.jpg", html_url: "http://example.com/f1" }
      ])
    });

    render(<UserProfile username="testuser" />);

    // Wait for the container to render after loading
    await waitFor(() => {
      expect(screen.getByTestId('profile-container')).toBeInTheDocument();
    });

    // Verify user details are plotted correctly
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('@testuser')).toBeInTheDocument();
    expect(screen.getByText('Test bio')).toBeInTheDocument();

    // Verify followers list is plotted correctly
    expect(screen.getByText('Followers')).toBeInTheDocument();
    expect(screen.getByText('follower1')).toBeInTheDocument();
  });
});
