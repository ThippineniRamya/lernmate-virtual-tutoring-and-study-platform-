import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Send, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Initialize Google AI with your API key
  const genAI = new GoogleGenAI({ apiKey: 'AIzaSyBMXvdMLxlYo5vwsM22Cuba-FpM0oaarps' });
  const model = genAI.models.generateContent;

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const result = await model({
        model: "gemini-2.0-flash",
        contents: inputMessage,
      });
      const text = result.text;

      const aiMessage = {
        id: Date.now() + 1,
        content: text,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      
      const errorMessage = {
        id: Date.now() + 1,
        content: 'Sorry, I encountered an error while processing your request. Please try again.',
        sender: 'ai',
        timestamp: new Date().toISOString(),
        isError: true
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopyMessage = async (messageId, content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (error) {
      console.error('Failed to copy message:', error);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInputMessage('');
    inputRef.current?.focus();
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const Message = ({ message }) => {
    const isAI = message.sender === 'ai';
    const isError = message.isError;

    return (
      <div className={`message ${isAI ? 'ai' : 'user'}`}>
        <div className="message-avatar">
          {isAI ? (
            <div className="ai-avatar">
              <Bot size={20} />
            </div>
          ) : (
            <div className="user-avatar">
              <User size={20} />
            </div>
          )}
        </div>
        
        <div className="message-content">
          <div className="message-header">
            <span className="sender-name">
              {isAI ? 'AI Assistant' : 'You'}
            </span>
            <span className="message-time">
              {formatTime(message.timestamp)}
            </span>
          </div>
          
          <div className={`message-text ${isError ? 'error' : ''}`}>
            {message.content}
          </div>
          
          {isAI && (
            <div className="message-actions">
              <button
                onClick={() => handleCopyMessage(message.id, message.content)}
                className="action-btn"
                title="Copy message"
              >
                {copiedMessageId === message.id ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="ai-chat">
      <div className="chat-header">
        <div className="header-content">
          <div className="header-icon">
            <Sparkles size={24} />
          </div>
          <div className="header-text">
            <h2>AI Chat Assistant</h2>
            <p>Powered by Google Gemini AI</p>
          </div>
        </div>
        <button onClick={handleNewChat} className="new-chat-btn" title="New chat">
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <div className="welcome-icon">
              <Sparkles size={48} />
            </div>
            <h3>Welcome to AI Chat!</h3>
            <p>Ask me anything - I'm here to help with your questions, explanations, or just to chat!</p>
            <div className="suggestions">
              <button 
                onClick={() => setInputMessage("Explain how AI works in simple terms")}
                className="suggestion-btn"
              >
                Explain how AI works in simple terms
              </button>
              <button 
                onClick={() => setInputMessage("Help me with a math problem")}
                className="suggestion-btn"
              >
                Help me with a math problem
              </button>
              <button 
                onClick={() => setInputMessage("Write a short story about space")}
                className="suggestion-btn"
              >
                Write a short story about space
              </button>
            </div>
          </div>
        ) : (
          messages.map(message => (
            <Message key={message.id} message={message} />
          ))
        )}
        
        {isLoading && (
          <div className="message ai">
            <div className="message-avatar">
              <div className="ai-avatar">
                <Bot size={20} />
              </div>
            </div>
            <div className="message-content">
              <div className="message-header">
                <span className="sender-name">AI Assistant</span>
              </div>
              <div className="loading-indicator">
                <Loader2 size={20} className="spinner" />
                <span>Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            ref={inputRef}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            rows="1"
            className="message-input"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="send-button"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="input-footer">
          <span>Press Enter to send, Shift+Enter for new line</span>
        </div>
      </div>

      <style>{`
        .ai-chat {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 140px);
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .chat-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-icon {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header-text h2 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0;
        }

        .header-text p {
          font-size: 0.875rem;
          opacity: 0.9;
          margin: 0;
        }

        .new-chat-btn {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: none;
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .new-chat-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .welcome-message {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          color: #6b7280;
        }

        .welcome-icon {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          width: 96px;
          height: 96px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 24px;
        }

        .welcome-message h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .welcome-message p {
          font-size: 1rem;
          margin-bottom: 32px;
          max-width: 400px;
        }

        .suggestions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
          max-width: 400px;
        }

        .suggestion-btn {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 12px 16px;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.875rem;
          color: #374151;
        }

        .suggestion-btn:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
        }

        .message {
          display: flex;
          gap: 12px;
          animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .message-avatar {
          flex-shrink: 0;
        }

        .ai-avatar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .user-avatar {
          background: #3b82f6;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .message-content {
          flex: 1;
          min-width: 0;
        }

        .message-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .sender-name {
          font-weight: 600;
          color: #1e293b;
          font-size: 0.875rem;
        }

        .message-time {
          font-size: 0.75rem;
          color: #6b7280;
        }

        .message-text {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px 16px;
          line-height: 1.5;
          color: #1e293b;
          white-space: pre-wrap;
        }

        .message.user .message-text {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .message-text.error {
          background: #fef2f2;
          border-color: #fecaca;
          color: #dc2626;
        }

        .message-actions {
          display: flex;
          gap: 8px;
          margin-top: 8px;
        }

        .action-btn {
          background: none;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 6px;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #374151;
        }

        .loading-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6b7280;
          font-size: 0.875rem;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .input-container {
          padding: 20px;
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .input-wrapper {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 12px;
          padding: 12px;
          transition: border-color 0.2s ease;
        }

        .input-wrapper:focus-within {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .message-input {
          flex: 1;
          border: none;
          background: none;
          resize: none;
          outline: none;
          font-family: inherit;
          font-size: 0.875rem;
          line-height: 1.4;
          max-height: 120px;
        }

        .message-input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .send-button {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease;
          flex-shrink: 0;
        }

        .send-button:hover:not(:disabled) {
          background: #2563eb;
        }

        .send-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .input-footer {
          margin-top: 8px;
          text-align: center;
        }

        .input-footer span {
          font-size: 0.75rem;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .ai-chat {
            height: calc(100vh - 120px);
          }

          .chat-header {
            padding: 16px;
          }

          .header-text h2 {
            font-size: 1.125rem;
          }

          .messages-container {
            padding: 16px;
          }

          .input-container {
            padding: 16px;
          }

          .suggestions {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default AIChat; 