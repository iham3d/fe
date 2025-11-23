/**
 * Foodengine AI Chatbot Server
 * Simple Express server with AI integration
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Chat conversation history (in-memory for simplicity)
const conversations = new Map();

// System prompt for the food assistant
const SYSTEM_PROMPT = `You are a friendly and helpful Foodengine AI assistant. You help users with:
- Recipe suggestions and cooking tips
- Ingredient information and substitutions
- Dietary advice and meal planning
- Food safety and storage tips
- Restaurant recommendations
- Nutrition questions

Keep your responses concise, friendly, and helpful. Use a casual, conversational tone.`;

/**
 * Send message to Anthropic Claude API
 */
async function sendToClaudeAPI(userMessage, conversationHistory = []) {
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
        console.error('ANTHROPIC_API_KEY not found in environment variables');
        return 'I\'m not properly configured yet. Please add your API key to the .env file.';
    }

    try {
        const messages = [
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-haiku-20240307',
                max_tokens: 1024,
                system: SYSTEM_PROMPT,
                messages: messages
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('Claude API error:', error);
            return 'Sorry, I encountered an error. Please try again.';
        }

        const data = await response.json();
        return data.content[0].text;
    } catch (error) {
        console.error('Error calling Claude API:', error);
        return 'Sorry, I\'m having trouble processing your request. Please try again.';
    }
}

/**
 * Alternative: Send message to OpenAI API (if you prefer)
 */
async function sendToOpenAI(userMessage, conversationHistory = []) {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
        console.error('OPENAI_API_KEY not found in environment variables');
        return 'I\'m not properly configured yet. Please add your API key to the .env file.';
    }

    try {
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: messages,
                max_tokens: 500,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('OpenAI API error:', error);
            return 'Sorry, I encountered an error. Please try again.';
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Error calling OpenAI API:', error);
        return 'Sorry, I\'m having trouble processing your request. Please try again.';
    }
}

/**
 * POST /api/chat
 * Main chat endpoint
 */
app.post('/api/chat', async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Use sessionId or create a simple one
        const session = sessionId || 'default';

        // Get or create conversation history
        if (!conversations.has(session)) {
            conversations.set(session, []);
        }

        const conversationHistory = conversations.get(session);

        // Send to AI (using Claude by default, switch to OpenAI if you prefer)
        const aiProvider = process.env.AI_PROVIDER || 'claude'; // 'claude' or 'openai'
        let response;

        if (aiProvider === 'openai') {
            response = await sendToOpenAI(message, conversationHistory);
        } else {
            response = await sendToClaudeAPI(message, conversationHistory);
        }

        // Update conversation history
        conversationHistory.push(
            { role: 'user', content: message },
            { role: 'assistant', content: response }
        );

        // Keep only last 10 messages to prevent memory issues
        if (conversationHistory.length > 10) {
            conversations.set(session, conversationHistory.slice(-10));
        }

        res.json({ response });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({
            error: 'Internal server error',
            response: 'Sorry, something went wrong. Please try again.'
        });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        provider: process.env.AI_PROVIDER || 'claude'
    });
});

/**
 * DELETE /api/chat/:sessionId
 * Clear conversation history
 */
app.delete('/api/chat/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    conversations.delete(sessionId);
    res.json({ message: 'Conversation cleared' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🤖 Foodengine Chatbot Server running on port ${PORT}`);
    console.log(`📡 API endpoint: http://localhost:${PORT}/api/chat`);
    console.log(`🔧 AI Provider: ${process.env.AI_PROVIDER || 'claude'}`);
});
