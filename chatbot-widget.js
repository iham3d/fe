/**
 * Foodengine AI Chatbot Widget
 * Simple AI chatbot for WordPress integration
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        apiUrl: 'http://localhost:3000/api/chat', // Change this to your server URL
        primaryColor: '#FF6B6B',
        headerText: 'Foodengine Assistant',
        placeholderText: 'Ask me about recipes, ingredients, or anything food-related...',
        initialMessage: 'Hi! 👋 I\'m your Foodengine assistant. How can I help you today?'
    };

    // Create chatbot HTML
    function createChatbotHTML() {
        const chatbotHTML = `
            <div id="foodengine-chatbot">
                <div id="chat-bubble" class="chat-bubble">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </div>

                <div id="chat-window" class="chat-window" style="display: none;">
                    <div class="chat-header">
                        <h3>${CONFIG.headerText}</h3>
                        <button id="close-chat" class="close-btn">&times;</button>
                    </div>

                    <div id="chat-messages" class="chat-messages">
                        <div class="message bot-message">
                            <div class="message-content">${CONFIG.initialMessage}</div>
                        </div>
                    </div>

                    <div class="chat-input-container">
                        <input
                            type="text"
                            id="chat-input"
                            placeholder="${CONFIG.placeholderText}"
                            autocomplete="off"
                        />
                        <button id="send-btn" class="send-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    // Create chatbot CSS
    function createChatbotCSS() {
        const style = document.createElement('style');
        style.textContent = `
            #foodengine-chatbot {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                z-index: 9999;
            }

            .chat-bubble {
                position: fixed;
                bottom: 20px;
                right: 20px;
                width: 60px;
                height: 60px;
                background: ${CONFIG.primaryColor};
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                transition: transform 0.3s, box-shadow 0.3s;
            }

            .chat-bubble:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 16px rgba(0,0,0,0.2);
            }

            .chat-window {
                position: fixed;
                bottom: 90px;
                right: 20px;
                width: 380px;
                height: 550px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.15);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                animation: slideUp 0.3s ease-out;
            }

            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .chat-header {
                background: ${CONFIG.primaryColor};
                color: white;
                padding: 16px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .chat-header h3 {
                margin: 0;
                font-size: 18px;
                font-weight: 600;
            }

            .close-btn {
                background: none;
                border: none;
                color: white;
                font-size: 28px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                transition: background 0.2s;
            }

            .close-btn:hover {
                background: rgba(255,255,255,0.2);
            }

            .chat-messages {
                flex: 1;
                overflow-y: auto;
                padding: 16px;
                background: #f8f9fa;
            }

            .message {
                margin-bottom: 12px;
                display: flex;
                animation: fadeIn 0.3s;
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .message-content {
                max-width: 80%;
                padding: 10px 14px;
                border-radius: 12px;
                line-height: 1.4;
                font-size: 14px;
            }

            .bot-message .message-content {
                background: white;
                border: 1px solid #e0e0e0;
                border-radius: 12px 12px 12px 4px;
            }

            .user-message {
                justify-content: flex-end;
            }

            .user-message .message-content {
                background: ${CONFIG.primaryColor};
                color: white;
                border-radius: 12px 12px 4px 12px;
            }

            .typing-indicator {
                display: flex;
                gap: 4px;
                padding: 10px 14px;
                background: white;
                border: 1px solid #e0e0e0;
                border-radius: 12px;
                width: fit-content;
            }

            .typing-indicator span {
                width: 8px;
                height: 8px;
                background: #999;
                border-radius: 50%;
                animation: typing 1.4s infinite;
            }

            .typing-indicator span:nth-child(2) {
                animation-delay: 0.2s;
            }

            .typing-indicator span:nth-child(3) {
                animation-delay: 0.4s;
            }

            @keyframes typing {
                0%, 60%, 100% {
                    transform: translateY(0);
                    opacity: 0.5;
                }
                30% {
                    transform: translateY(-10px);
                    opacity: 1;
                }
            }

            .chat-input-container {
                display: flex;
                padding: 16px;
                background: white;
                border-top: 1px solid #e0e0e0;
                gap: 8px;
            }

            #chat-input {
                flex: 1;
                border: 1px solid #e0e0e0;
                border-radius: 20px;
                padding: 10px 16px;
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;
            }

            #chat-input:focus {
                border-color: ${CONFIG.primaryColor};
            }

            .send-btn {
                background: ${CONFIG.primaryColor};
                color: white;
                border: none;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
            }

            .send-btn:hover {
                background: #ff5252;
            }

            .send-btn:disabled {
                background: #ccc;
                cursor: not-allowed;
            }

            @media (max-width: 480px) {
                .chat-window {
                    width: calc(100vw - 40px);
                    height: calc(100vh - 140px);
                    bottom: 90px;
                    right: 20px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add message to chat
    function addMessage(text, isUser = false) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;

        messageDiv.appendChild(contentDiv);
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Show typing indicator
    function showTypingIndicator() {
        const messagesContainer = document.getElementById('chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typing-indicator';

        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;

        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Remove typing indicator
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Send message to API
    async function sendMessage(message) {
        try {
            const response = await fetch(CONFIG.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('Error sending message:', error);
            return 'Sorry, I\'m having trouble connecting right now. Please try again later.';
        }
    }

    // Handle send message
    async function handleSendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();

        if (!message) return;

        addMessage(message, true);
        input.value = '';

        const sendBtn = document.getElementById('send-btn');
        sendBtn.disabled = true;
        input.disabled = true;

        showTypingIndicator();

        const response = await sendMessage(message);

        removeTypingIndicator();
        addMessage(response, false);

        sendBtn.disabled = false;
        input.disabled = false;
        input.focus();
    }

    // Initialize chatbot
    function initChatbot() {
        createChatbotCSS();
        createChatbotHTML();

        const chatBubble = document.getElementById('chat-bubble');
        const chatWindow = document.getElementById('chat-window');
        const closeBtn = document.getElementById('close-chat');
        const sendBtn = document.getElementById('send-btn');
        const chatInput = document.getElementById('chat-input');

        chatBubble.addEventListener('click', () => {
            chatWindow.style.display = 'flex';
            chatBubble.style.display = 'none';
            chatInput.focus();
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.style.display = 'none';
            chatBubble.style.display = 'flex';
        });

        sendBtn.addEventListener('click', handleSendMessage);

        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage();
            }
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
