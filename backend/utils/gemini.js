const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateRoadmapWithAI = async (topic, durationWeeks) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
    const prompt = createRoadmapPrompt(topic, durationWeeks);
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return parseAIResponse(text, topic, durationWeeks);
    
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error(`AI service error: ${error.message}`);
  }
};

const createRoadmapPrompt = (topic, durationWeeks) => {
  return `
Generate a *detailed, hierarchical learning roadmap* for the topic **"${topic}"**, designed to be completed in **${durationWeeks} weeks**.

Each roadmap should:
- Be broken into *logical milestones* (e.g., Foundations → Core Concepts → Practical Projects → Advanced Topics).
- Each milestone should have multiple *sub-steps* or *tasks* (2–5 per milestone).
- Each step must include:
  - **id**, **title**, **description**
  - **estimatedHours**
  - **resources** → array of learning links with titles and "free" flag.

Focus on creating *realistic, progressive learning flow* — each step should depend on the previous one.

Output **ONLY valid JSON** in the following format:

{
  "id": "unique-id",
  "title": "Learning Roadmap for [Topic]",
  "description": "A structured roadmap to master [Topic]",
  "difficulty": "beginner|intermediate|advanced",
  "totalDuration": ${durationWeeks},
  "milestones": [
    {
      "id": "milestone-1",
      "title": "Milestone Title",
      "durationWeeks": 2,
      "steps": [
        {
          "id": "step-1",
          "title": "Step title",
          "description": "Detailed description",
          "estimatedHours": 8,
          "resources": [
            {
              "id": "res-1",
              "title": "Resource title",
              "url": "https://example.com",
              "free": true
            }
          ]
        }
      ]
    }
  ]
}

Guidelines:
- Number of milestones: 3–8 depending on topic complexity.
- Each milestone: 2–5 detailed steps.
- Each step: 5–20 hours of learning.
- Include both *theory* and *projects*.
- Prefer **free and official** resources (e.g., docs, YouTube, freeCodeCamp, Coursera free).
- Use **real URLs**.
- Ensure total estimated time aligns with ${durationWeeks} weeks.
- Use simple English and actionable learning tasks.
- Respond only with the JSON (no markdown).`;
};


const parseAIResponse = (response, topic, durationWeeks) => {
  try {
    const cleaned = response.replace(/```json|```/g, '').trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

    if (!jsonMatch) throw new Error('Invalid JSON from AI');

    const roadmap = JSON.parse(jsonMatch[0]);

    return {
      id: roadmap.id || `roadmap-${Date.now()}`,
      title: roadmap.title || `Learning Roadmap for ${topic}`,
      description: roadmap.description || `Learn ${topic} step by step.`,
      difficulty: validateDifficulty(roadmap.difficulty),
      totalDuration: durationWeeks,
      progress: 0,
      milestones: validateMilestones(roadmap.milestones || []),
      createdAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Parsing error:', error);
    return createFallbackRoadmap(topic, durationWeeks);
  }
};

const validateMilestones = (milestones) => {
  return milestones.map((m, i) => ({
    id: m.id || `milestone-${i + 1}`,
    title: m.title || `Milestone ${i + 1}`,
    durationWeeks: m.durationWeeks || 2,
    steps: validateSteps(m.steps || [])
  }));
};


const validateDifficulty = (difficulty) => {
  const validDifficulties = ['beginner', 'intermediate', 'advanced'];
  return validDifficulties.includes(difficulty?.toLowerCase()) ? difficulty.toLowerCase() : 'beginner';
};

const validateSteps = (steps, durationWeeks) => {
  if (!Array.isArray(steps) || steps.length === 0) {
    return createDefaultSteps(durationWeeks);
  }

  return steps.map((step, index) => ({
    id: step.id || `step-${index + 1}-${Math.random().toString(36).substr(2, 4)}`,
    title: step.title || `Step ${index + 1}`,
    description: step.description || 'Learn the fundamentals and practice regularly.',
    estimatedHours: Math.max(1, Math.min(40, step.estimatedHours || 10)),
    completed: false,
    resources: validateResources(step.resources || [])
  }));
};

const validateResources = (resources) => {
  if (!Array.isArray(resources)) return [];
  
  return resources.slice(0, 5).map((resource, index) => ({
    id: resource.id || `resource-${index + 1}-${Math.random().toString(36).substr(2, 4)}`,
    title: resource.title || 'Learning Resource',
    url: resource.url || 'https://example.com',
    free: !!resource.free
  }));
};

const createFallbackRoadmap = (topic, durationWeeks) => {
  const stepsCount = Math.max(4, Math.min(8, Math.floor(durationWeeks / 2)));
  
  return {
    id: `fallback-${Date.now()}`,
    title: `Learning Roadmap for ${topic}`,
    description: `A ${durationWeeks}-week learning path covering ${topic} fundamentals and advanced topics.`,
    difficulty: 'beginner',
    totalDuration: durationWeeks,
    progress: 0,
    steps: createDefaultSteps(stepsCount),
    createdAt: new Date().toISOString()
  };
};

const createDefaultSteps = (stepsCount) => {
  const steps = [];
  const commonResources = {
    'programming': [
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', free: true },
      { title: 'freeCodeCamp', url: 'https://freecodecamp.org', free: true },
      { title: 'YouTube Tutorials', url: 'https://youtube.com', free: true }
    ],
    'default': [
      { title: 'Official Documentation', url: 'https://example.com/docs', free: true },
      { title: 'Wikipedia Overview', url: 'https://wikipedia.org', free: true }
    ]
  };

  for (let i = 0; i < stepsCount; i++) {
    steps.push({
      id: `step-${i + 1}`,
      title: `Week ${i + 1}: Fundamental Concepts`,
      description: `Learn the core concepts and practice with hands-on exercises. Focus on understanding the basics before moving to advanced topics.`,
      estimatedHours: 10,
      completed: false,
      resources: commonResources.programming
    });
  }
  return steps;
};

module.exports = {
  generateRoadmapWithAI
};