const { generateRoadmapWithAI } = require('../utils/gemini'); // Updated import

const generateRoadmap = async (req, res) => {
  try {
    const { topic, duration } = req.body;

    // Validation
    if (!topic || !duration) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Topic and duration are required'
      });
    }

    if (typeof topic !== 'string' || topic.trim().length === 0) {
      return res.status(400).json({
        error: 'Invalid topic',
        message: 'Topic must be a non-empty string'
      });
    }

    if (typeof duration !== 'number' || duration < 1 || duration > 52) {
      return res.status(400).json({
        error: 'Invalid duration',
        message: 'Duration must be a number between 1 and 52 weeks'
      });
    }

    console.log(`Generating roadmap for: ${topic} (${duration} weeks)`);
    
    // Generate roadmap using Gemini AI
    const roadmap = await generateRoadmapWithAI(topic.trim(), duration);
    
    res.json(roadmap);
    
  } catch (error) {
    console.error('Roadmap generation error:', error);
    
    if (error.message.includes('API key') || error.message.includes('Gemini') || error.message.includes('Google')) {
      return res.status(500).json({
        error: 'AI service unavailable',
        message: 'Unable to generate roadmap at the moment. Please try again later.'
      });
    }
    
    res.status(500).json({
      error: 'Failed to generate roadmap',
      message: error.message
    });
  }
};

module.exports = {
  generateRoadmap
};