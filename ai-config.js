// Gemini AI Configuration and Helper Functions
// Add your Gemini API key here
const GEMINI_CONFIG = {
    API_KEY: 'YOUR_GEMINI_API_KEY_HERE', // Replace with your actual API key
    API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    
    // AI-powered sorting prompts
    SORTING_PROMPTS: {
        repositories: {
            byQuality: 'Sort these repositories by code quality, documentation, and maintenance level. Return a JSON array of repository IDs in order of best quality first.',
            byActivity: 'Sort these repositories by recent activity and community engagement. Return a JSON array of repository IDs in order of most active first.',
            byBeginnerFriendly: 'Sort these repositories by how beginner-friendly they are (good documentation, simple code, welcoming community). Return a JSON array of repository IDs in order of most beginner-friendly first.'
        },
        users: {
            byExpertise: 'Sort these users by their technical expertise and contribution quality. Return a JSON array of usernames in order of most skilled first.',
            byActivity: 'Sort these users by their recent GitHub activity and contributions. Return a JSON array of usernames in order of most active first.',
            byMentorship: 'Sort these users by how likely they are to be good mentors (experience, community involvement, documentation quality). Return a JSON array of usernames in order of best mentor potential first.'
        }
    }
};

// Function to call Gemini AI for intelligent sorting
async function callGeminiForSorting(items, sortType, category) {
    if (GEMINI_CONFIG.API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
        console.warn('Gemini API key not configured. Skipping AI sorting.');
        return items;
    }

    try {
        const prompt = GEMINI_CONFIG.SORTING_PROMPTS[category]?.[sortType];
        if (!prompt) {
            console.warn(`Invalid sort type: ${sortType} for category: ${category}`);
            return items;
        }

        // Prepare items data for the AI
        const itemsData = items.map(item => {
            if (category === 'repositories') {
                return {
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    stars: item.stargazers_count,
                    forks: item.forks_count,
                    language: item.language,
                    updated: item.updated_at
                };
            } else if (category === 'users') {
                return {
                    username: item.login,
                    name: item.name,
                    bio: item.bio,
                    followers: item.followers,
                    repositories: item.public_repos,
                    contributions: item.contributions,
                    location: item.location
                };
            }
        });

        const fullPrompt = `${prompt}\n\nItems to sort:\n${JSON.stringify(itemsData, null, 2)}`;

        const response = await fetch(`${GEMINI_CONFIG.API_URL}?key=${GEMINI_CONFIG.API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: fullPrompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error('AI sorting request failed');
        }

        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;
        
        // Extract JSON array from the response
        const jsonMatch = aiResponse.match(/\[[\s\S]*?\]/);
        if (jsonMatch) {
            const sortedIds = JSON.parse(jsonMatch[0]);
            
            // Sort items based on AI response
            const sortedItems = [];
            const idKey = category === 'repositories' ? 'id' : 'login';
            
            sortedIds.forEach(id => {
                const item = items.find(item => item[idKey] === id);
                if (item) {
                    sortedItems.push(item);
                }
            });
            
            // Add any items not mentioned by AI at the end
            items.forEach(item => {
                if (!sortedItems.includes(item)) {
                    sortedItems.push(item);
                }
            });
            
            return sortedItems;
        }
        
        // Fallback to original order if AI response parsing fails
        return items;
        
    } catch (error) {
        console.error('AI sorting error:', error);
        return items;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GEMINI_CONFIG, callGeminiForSorting };
}
