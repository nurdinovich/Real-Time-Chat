import axios from 'axios'

export const API_BASE_URL = 'https://669aa6fc9ba098ed610063d6.mockapi.io/chat'
export const USERS_API_URL = 'https://hr2.sibers.com/test/frontend/users.json'

// Check if MockAPI endpoint exists and is accessible
const checkMockApiAvailability = async (): Promise<boolean> => {
	try {
		const response = await axios.get(API_BASE_URL, { timeout: 5000 })
		return response.status === 200
	} catch (error) {
		console.warn('MockAPI is not available, using local storage fallback')
		return false
	}
}

export const apiClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 8000, // Shorter timeout
	headers: {
		'Content-Type': 'application/json',
	},
})

// Simple response interceptor
apiClient.interceptors.response.use(
	response => response,
	error => {
		// Don't log full error details to avoid console noise
		console.warn(`API call failed: ${error.config?.url} - ${error.message}`)
		return Promise.reject(error)
	}
)

// Helper function to handle API calls with fallback
export const apiCallWithFallback = async <T>(
	apiCall: () => Promise<T>,
	fallback: T,
	operation: string
): Promise<T> => {
	try {
		return await apiCall()
	} catch (error) {
		console.warn(`${operation} failed, using fallback:`, error)
		return fallback
	}
}
