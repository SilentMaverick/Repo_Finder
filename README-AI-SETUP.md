# Gemini AI Integration Setup Guide

This document explains how to set up and use the Gemini AI features in your GitHub Explorer application.

## Features Added

### 1. AI-Powered Search
- **Natural Language Processing**: Convert plain English queries into optimized GitHub search parameters
- **Smart Parameter Detection**: Automatically detects programming languages, locations, and sorting preferences
- **Fallback Support**: Gracefully falls back to regular search if AI is unavailable

### 2. AI-Powered Sorting
- **Quality-Based Sorting**: Sort repositories by code quality, documentation, and maintenance
- **Activity-Based Sorting**: Prioritize recently active and engaging projects/users
- **Beginner-Friendly Sorting**: Identify repositories suitable for beginners
- **Expertise Sorting**: Find users with proven technical expertise

## Setup Instructions

### Step 1: Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### Step 2: Configure the API Key

You need to update the API key in **two places**:

#### Option A: Edit the files directly (Recommended for development)

1. Open `ai-config.js`
2. Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key:
   ```javascript
   const GEMINI_CONFIG = {
       API_KEY: 'your-actual-api-key-here', // Replace this line
       // ... rest of config
   };
   ```

3. Also update in `repositories.js` and `users.js`:
   ```javascript
   const GEMINI_API_KEY = 'your-actual-api-key-here'; // Replace this line
   ```

#### Option B: Environment variables (Recommended for production)

Add this to your environment or server configuration:
```
GEMINI_API_KEY=your-actual-api-key-here
```

## Usage Examples

### AI Search Examples

**Repositories Page:**
- "Find popular React projects for beginners"
- "Show me well-documented Python machine learning libraries"
- "I need active TypeScript projects with good tests"

**Users Page:**
- "Find experienced Python developers in US"
- "Show me JavaScript experts with many followers"
- "I need Go developers who contribute frequently"

### AI Sorting Examples

The AI sorting can intelligently order results based on:

**For Repositories:**
- **Quality**: Code quality, documentation completeness, maintenance level
- **Activity**: Recent commits, issues being resolved, community engagement
- **Beginner-Friendly**: Good documentation, simple codebase, welcoming community

**For Users:**
- **Expertise**: Technical skill level, contribution quality, project complexity
- **Activity**: Recent GitHub activity, consistent contributions
- **Mentorship**: Experience level, community involvement, documentation quality

## API Rate Limits

- Gemini API has usage limits (check your Google AI Studio dashboard)
- The application includes error handling for rate limits
- If AI features fail, the app gracefully falls back to regular search

## Troubleshooting

### Common Issues

1. **"AI search failed" message**
   - Check your API key is correctly set
   - Verify you have internet connectivity
   - Check if you've exceeded API rate limits

2. **No results from AI search**
   - Try rephrasing your query
   - Check if the search terms are too specific
   - Verify the GitHub API is accessible

3. **AI sorting not working**
   - Ensure you have search results first
   - Check your API key configuration
   - Try regular sorting to verify basic functionality

### Debug Mode

To enable debug logging, open browser developer console and look for:
- `Gemini API Error:` - API-related errors
- `AI Search Error:` - Search processing errors
- `AI sorting error:` - Sorting-related errors

## Security Notes

- **Never commit your API key to version control**
- Consider using environment variables in production
- The API key is sent to Google's servers for processing
- Review Google's Gemini API terms of service

## Features in Detail

### AI Search Flow
1. User enters natural language query
2. Query is sent to Gemini API with context
3. AI returns structured search parameters
4. Parameters are applied to GitHub API search
5. Results are displayed to user

### AI Sorting Flow
1. Search results are collected
2. Item data is sent to Gemini with sorting criteria
3. AI analyzes and ranks items
4. Results are reordered based on AI recommendations
5. Sorted results are displayed

## Future Enhancements

Potential improvements to consider:
- Caching AI responses to reduce API calls
- More sophisticated sorting criteria
- Integration with other AI models
- Custom AI prompt configuration
- Analytics on AI usage patterns
