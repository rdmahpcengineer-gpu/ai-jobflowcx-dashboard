import { Application, Inquiry, SocialPost, ForecastDatapoint, OutreachCampaign } from '../types/schemas';
import { mockApplications, mockInquiries, mockPosts, mockForecastData, mockOutreachCampaign } from '../mockData';

const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK_DATA === 'true';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5678/webhook'; // Default n8n webhook base

// Helper for real API calls
const fetchData = async <T>(endpoint: string): Promise<T> => {
    if (ENABLE_MOCK) {
        console.warn(`[Mock Mode] Fetching ${endpoint} stopped. Returning mock data.`);
        return Promise.reject('Mock mode enabled');
    }

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Fetch failed for ${endpoint}`, error);
        throw error;
    }
};

export const api = {
    getApplications: async (): Promise<Application[]> => {
        if (ENABLE_MOCK) return Promise.resolve(mockApplications);
        return fetchData<Application[]>('/applications');
    },

    getInquiries: async (): Promise<Inquiry[]> => {
        if (ENABLE_MOCK) return Promise.resolve(mockInquiries);
        return fetchData<Inquiry[]>('/inquiries');
    },

    getAuthorityPosts: async (): Promise<SocialPost[]> => {
        if (ENABLE_MOCK) return Promise.resolve(mockPosts);
        return fetchData<SocialPost[]>('/posts');
    },

    getForecast: async (): Promise<ForecastDatapoint[]> => {
        if (ENABLE_MOCK) return Promise.resolve(mockForecastData);
        return fetchData<ForecastDatapoint[]>('/forecast');
    },

    getOutreachStats: async (): Promise<OutreachCampaign> => {
        if (ENABLE_MOCK) return Promise.resolve(mockOutreachCampaign);
        return fetchData<OutreachCampaign>('/outreach');
    },
};
