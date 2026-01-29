import { Linking, Alert, Platform } from 'react-native';
import { YOUTUBE_CONFIG } from '../config/youtubeConfig';

export const YouTubeService = {
    /**
     * Search for videos on YouTube
     * @param {string} query 
     * @returns {Promise<Array>} Array of formatted video objects
     */
    searchVideos: async (query) => {
        try {
            if (!query) return [];

            // Check if API key is not configured
            if (YOUTUBE_CONFIG.API_KEY === 'YOUR_YOUTUBE_API_KEY') {
                console.warn('YouTube API Key is missing');
                return [];
            }

            const url = `${YOUTUBE_CONFIG.BASE_URL}/search?part=snippet&maxResults=10&q=${encodeURIComponent(query + ' meditation')}&type=video&key=${YOUTUBE_CONFIG.API_KEY}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                console.error('YouTube API Error:', data.error);
                return [];
            }

            return data.items.map(item => ({
                id: item.id.videoId,
                title: item.snippet.title,
                category: 'YouTube',
                duration: 'YouTube', // API doesn't return duration in search, requires second call. keeping simple.
                image: item.snippet.thumbnails.high.url,
                premium: false,
                trending: false,
                isYouTube: true,
                url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
                deepLink: `vnd.youtube:${item.id.videoId}`,
                description: item.snippet.description
            }));

        } catch (error) {
            console.error('YouTube Search Exception:', error);
            return [];
        }
    },

    /**
     * Open video in YouTube app or Browser
     * @param {string} videoId 
     */
    openYouTube: async (videoId) => {
        const appUrl = `vnd.youtube:${videoId}`;
        const webUrl = `https://www.youtube.com/watch?v=${videoId}`;

        if (Platform.OS === 'web') {
            window.open(webUrl, '_blank');
            return;
        }

        try {
            const supported = await Linking.canOpenURL(appUrl);
            if (supported) {
                await Linking.openURL(appUrl);
            } else {
                await Linking.openURL(webUrl);
            }
        } catch (error) {
            console.error('Error opening YouTube:', error);
            await Linking.openURL(webUrl);
        }
    }
};
