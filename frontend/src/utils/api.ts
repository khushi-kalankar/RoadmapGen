const API_BASE_URL ='http://localhost:5000/api';

export const generateRoadmap = async (topic: string, duration: number) => {
  try {
    const response = await fetch(`${API_BASE_URL}/roadmap/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic, duration }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to generate roadmap');
    }

    return await response.json();
  } catch (error:any) {
    console.error('API Error:', error);
    throw new Error(error.message || 'Network error. Please try again.');
  }
};