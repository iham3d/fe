# Foodengine AI Chatbot

A simple, lightweight AI chatbot that can be easily integrated into any WordPress website. Perfect for providing food-related assistance, recipe suggestions, and customer support.

## Features

- 🤖 AI-powered responses using Claude or OpenAI
- 💬 Clean, modern chat interface
- 📱 Fully responsive design
- 🎨 Easy to customize colors and styling
- 🔌 Simple WordPress integration
- 💾 Conversation history support
- ⚡ Fast and lightweight

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your API key:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```
AI_PROVIDER=claude
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

Or if you prefer OpenAI:

```
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Start the Server

```bash
npm start
```

The server will run on `http://localhost:3000`

### 4. Add to WordPress

Add this code to your WordPress site (in footer or using a plugin):

```html
<script src="http://your-server-url:3000/chatbot-widget.js"></script>
```

See [WORDPRESS_INTEGRATION.md](WORDPRESS_INTEGRATION.md) for detailed integration instructions.

## Project Structure

```
foodengine-chatbot/
├── chatbot-widget.js       # Frontend chatbot widget
├── server.js               # Backend API server
├── package.json           # Dependencies
├── .env.example           # Environment variables template
├── README.md              # This file
└── WORDPRESS_INTEGRATION.md  # WordPress setup guide
```

## Configuration

### Chatbot Appearance

Edit the `CONFIG` object in `chatbot-widget.js`:

```javascript
const CONFIG = {
    apiUrl: 'http://localhost:3000/api/chat',
    primaryColor: '#FF6B6B',              // Brand color
    headerText: 'Foodengine Assistant',    // Header title
    placeholderText: 'Ask me anything...', // Input placeholder
    initialMessage: 'Hi! How can I help?'  // Greeting message
};
```

### AI Behavior

Edit the `SYSTEM_PROMPT` in `server.js` to customize the AI's personality and expertise:

```javascript
const SYSTEM_PROMPT = `You are a friendly Foodengine assistant...`;
```

## API Endpoints

### POST /api/chat
Send a message to the chatbot

**Request:**
```json
{
  "message": "What's a good recipe for pasta?",
  "sessionId": "optional-session-id"
}
```

**Response:**
```json
{
  "response": "Here's a great pasta recipe..."
}
```

### GET /api/health
Check server status

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "provider": "claude"
}
```

### DELETE /api/chat/:sessionId
Clear conversation history for a session

## Getting API Keys

### Anthropic Claude (Recommended)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Go to API Keys section
4. Create a new key
5. Model used: `claude-3-haiku-20240307` (fast and affordable)

### OpenAI (Alternative)
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Go to API Keys section
4. Create a new key
5. Model used: `gpt-3.5-turbo`

## Deployment

### Deploy to Heroku

```bash
heroku create your-app-name
git push heroku main
heroku config:set ANTHROPIC_API_KEY=your_key_here
```

### Deploy to VPS

1. Upload files to your server
2. Install Node.js (v16 or higher)
3. Run `npm install --production`
4. Set up environment variables
5. Use PM2 to keep the app running:

```bash
npm install -g pm2
pm2 start server.js --name foodengine-chatbot
pm2 save
pm2 startup
```

### Deploy with Docker

Create a `Dockerfile`:

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t foodengine-chatbot .
docker run -p 3000:3000 --env-file .env foodengine-chatbot
```

## Customization Examples

### Change Colors

Edit `chatbot-widget.js`:

```javascript
primaryColor: '#4CAF50',  // Green theme
```

### Add Custom Greetings

```javascript
initialMessage: 'Welcome to Foodengine! 🍕 What can I cook for you today?'
```

### Modify AI Personality

Edit `server.js`:

```javascript
const SYSTEM_PROMPT = `You are a professional chef assistant specializing in Italian cuisine...`;
```

## Troubleshooting

### Chatbot doesn't appear
- Check browser console for errors
- Verify the script URL is accessible
- Check for JavaScript conflicts

### API errors
- Verify your API key is correct
- Check API key has credits/quota
- Review server logs: `npm start`

### CORS errors
- Ensure CORS is enabled in `server.js`
- Check your domain is allowed
- Verify the API URL is correct

## Performance Tips

1. **Use a CDN**: Host `chatbot-widget.js` on a CDN
2. **Enable caching**: Add caching headers
3. **Limit history**: Conversation history is limited to 10 messages
4. **Use Haiku**: Claude Haiku is faster and cheaper than Sonnet/Opus

## Security Best Practices

1. ✅ Never expose API keys in frontend code
2. ✅ Use HTTPS in production
3. ✅ Implement rate limiting
4. ✅ Validate user input
5. ✅ Set proper CORS policies
6. ✅ Keep dependencies updated

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this in your projects!

## Support

For WordPress integration help, see [WORDPRESS_INTEGRATION.md](WORDPRESS_INTEGRATION.md)

For general issues, please open an issue on GitHub.
