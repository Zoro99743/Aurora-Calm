import { encode } from 'base-64';
import { Linking, Alert } from 'react-native';

// TODO: Replace these with your own Spotify Client Creds from Developer Dashboard (https://developer.spotify.com/dashboard)
const CLIENT_ID = 'YOUR_CLIENT_ID_HERE'; // User must replace this
const CLIENT_SECRET = 'YOUR_CLIENT_SECRET_HERE'; // User must replace this

const AUTH_ENDPOINT = 'https://accounts.spotify.com/api/token';
const API_ENDPOINT = 'https://api.spotify.com/v1';

let accessToken = null;
let tokenExpiry = null;

export const SpotifyService = {

    // Get Access Token (Client Credentials Flow - Public Data Only)
    getAccessToken: async () => {
        // Return cached token if still valid
        if (accessToken && tokenExpiry && new Date() < tokenExpiry) {
            return accessToken;
        }

        try {
            if (CLIENT_ID === 'YOUR_CLIENT_ID_HERE') {
                // Fallback for demo/no-keys: Return null so UI handles it gracefully or uses mock data
                console.warn('Spotify Client ID not set in SpotifyService.js');
                return null;
            }

            const credsB64 = encode(`${CLIENT_ID}:${CLIENT_SECRET}`);
            const response = await fetch(AUTH_ENDPOINT, {
                method: 'POST',
                headers: {
                    Authorization: `Basic ${credsB64}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: 'grant_type=client_credentials',
            });

            const data = await response.json();
            if (data.access_token) {
                accessToken = data.access_token;
                const now = new Date();
                now.setSeconds(now.getSeconds() + data.expires_in);
                tokenExpiry = now;
                return accessToken;
            } else {
                console.error('Spotify Auth Failed:', data);
                return null;
            }
        } catch (error) {
            console.error('Spotify Token Error:', error);
            return null;
        }
    },

    // Search for Playlists
    searchPlaylists: async (query = 'Meditation') => {
        const token = await SpotifyService.getAccessToken();
        if (!token) return [];

        try {
            const response = await fetch(`${API_ENDPOINT}/search?q=${encodeURIComponent(query)}&type=playlist&limit=10`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();

            if (data.playlists && data.playlists.items) {
                return data.playlists.items.map(item => ({
                    id: item.id,
                    title: item.name,
                    category: 'Spotify',
                    duration: 'Playlist',
                    image: item.images?.[0]?.url || 'https://via.placeholder.com/150',
                    premium: false,
                    trending: false,
                    url: null, // No direct audio URL
                    deepLink: item.uri, // spotify:playlist:ID
                    webLink: item.external_urls?.spotify,
                    description: item.description,
                    isSpotify: true
                }));
            }
            return [];
        } catch (error) {
            console.error('Spotify Search Error:', error);
            return [];
        }
    },

    // Open Spotify App or Web
    openSpotify: (deepLink, webLink) => {
        Linking.canOpenURL(deepLink).then(supported => {
            if (supported) {
                Linking.openURL(deepLink);
            } else {
                if (webLink) {
                    Linking.openURL(webLink);
                } else {
                    Alert.alert("Spotify Not Found", "Could not open Spotify app or web link.");
                }
            }
        }).catch(err => {
            console.error('An error occurred', err);
            if (webLink) Linking.openURL(webLink);
        });
    },
    // Search for Tracks
    searchTracks: async (query) => {
        const token = await SpotifyService.getAccessToken();
        if (!token) return [];

        try {
            const response = await fetch(`${API_ENDPOINT}/search?q=${encodeURIComponent(query)}&type=track&limit=20`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();

            if (data.tracks && data.tracks.items) {
                return data.tracks.items.map(item => ({
                    id: item.id,
                    title: item.name,
                    category: 'Spotify',
                    duration: `${Math.floor(item.duration_ms / 60000)}:${((item.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}`,
                    image: item.album.images?.[0]?.url || 'https://via.placeholder.com/150',
                    premium: false,
                    trending: false,
                    url: null,
                    deepLink: item.uri,
                    webLink: item.external_urls?.spotify,
                    description: item.artists.map(a => a.name).join(', '),
                    isSpotify: true
                }));
            }
            return [];
        } catch (error) {
            console.error('Spotify Track Search Error:', error);
            return [];
        }
    },
    // Get Tracks from a Playlist
    getPlaylistTracks: async (playlistId) => {
        const token = await SpotifyService.getAccessToken();
        if (!token) return [];

        try {
            const response = await fetch(`${API_ENDPOINT}/playlists/${playlistId}/tracks?limit=50`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();

            if (data.items) {
                return data.items.map(item => {
                    const track = item.track;
                    return {
                        id: track.id,
                        title: track.name,
                        category: 'Playlists', // Tag for our filters
                        duration: `${Math.floor(track.duration_ms / 60000)}:${((track.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}`,
                        image: track.album.images?.[0]?.url || 'https://via.placeholder.com/150',
                        premium: false,
                        trending: false,
                        url: null,
                        deepLink: track.uri,
                        webLink: track.external_urls?.spotify,
                        description: track.artists.map(a => a.name).join(', '),
                        isSpotify: true
                    };
                });
            }
            return [];
        } catch (error) {
            console.error('Spotify Playlist Tracks Error:', error);
            return [];
        }
    }
};
