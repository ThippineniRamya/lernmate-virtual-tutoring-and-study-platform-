import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  MessageCircle, 
  Send, 
  Search, 
  Phone, 
  Video, 
  MoreVertical,
  Paperclip,
  Smile,
  Clock,
  Check,
  CheckCheck
} from 'lucide-react';

const Chat = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Mock conversations data
    const mockConversations = [
      {
        id: 1,
        name: user?.role === 'student' ? 'Dr. Sarah Johnson' : 'John Smith',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.role === 'student' ? 'sarah' : 'john'}`,
        role: user?.role === 'student' ? 'tutor' : 'student',
        lastMessage: 'Thanks for the great session today!',
        lastMessageTime: '2 min ago',
        unreadCount: 2,
        isOnline: true,
        subject: 'Mathematics'
      },
      {
        id: 2,
        name: user?.role === 'student' ? 'Prof. Michael Chen' : 'Lisa Wang',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.role === 'student' ? 'michael' : 'lisa'}`,
        role: user?.role === 'student' ? 'tutor' : 'student',
        lastMessage: 'I\'ll send you the physics notes shortly',
        lastMessageTime: '1 hour ago',
        unreadCount: 0,
        isOnline: false,
        subject: 'Physics'
      },
      {
        id: 3,
        name: user?.role === 'student' ? 'Emma Rodriguez' : 'Alex Rivera',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.role === 'student' ? 'emma' : 'alex'}`,
        role: user?.role === 'student' ? 'tutor' : 'student',
        lastMessage: 'Let\'s schedule our next session',
        lastMessageTime: '2 days ago',
        unreadCount: 1,
        isOnline: true,
        subject: 'English'
      }
    ];

    setConversations(mockConversations);
    setSelectedConversation(mockConversations[0]);
  }, [user]);

  useEffect(() => {
    if (selectedConversation) {
      // Mock messages for selected conversation
      const mockMessages = [
        {
          id: 1,
          senderId: selectedConversation.id,
          senderName: selectedConversation.name,
          content: 'Hi! Ready for our math session today?',
          timestamp: '2025-01-17T14:00:00Z',
          status: 'read'
        },
        {
          id: 2,
          senderId: user.id,
          senderName: user.name,
          content: 'Yes, I\'m excited! I have some questions about calculus.',
          timestamp: '2025-01-17T14:01:00Z',
          status: 'read'
        },
        {
          id: 3,
          senderId: selectedConversation.id,
          senderName: selectedConversation.name,
          content: 'Perfect! Let\'s start with derivatives. Can you share your screen?',
          timestamp: '2025-01-17T14:02:00Z',
          status: 'read'
        },
        {
          id: 4,
          senderId: user.id,
          senderName: user.name,
          content: 'Sure! Give me a second to set it up.',
          timestamp: '2025-01-17T14:03:00Z',
          status: 'delivered'
        },
        {
          id: 5,
          senderId: selectedConversation.id,
          senderName: selectedConversation.name,
          content: 'Thanks for the great session today! You\'re making excellent progress.',
          timestamp: '2025-01-17T15:00:00Z',
          status: 'sent'
        }
      ];

      setMessages(mockMessages);
    }
  }, [selectedConversation, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      senderId: user.id,
      senderName: user.name,
      content: newMessage,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Update conversation last message
    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id 
        ? { ...conv, lastMessage: newMessage, lastMessageTime: 'now' }
        : conv
    ));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getMessageStatus = (status) => {
    switch (status) {
      case 'sent': return <Check size={14} />;
      case 'delivered': return <CheckCheck size={14} />;
      case 'read': return <CheckCheck size={14} className="text-blue-500" />;
      default: return <Clock size={14} />;
    }
  };

  const ConversationItem = ({ conversation }) => (
    <div 
      className={`conversation-item ${selectedConversation?.id === conversation.id ? 'active' : ''}`}
      onClick={() => setSelectedConversation(conversation)}
    >
      <div className="conversation-avatar">
        <img src={conversation.avatar} alt={conversation.name} />
        {conversation.isOnline && <div className="online-indicator"></div>}
      </div>
      
      <div className="conversation-info">
        <div className="conversation-header">
          <h4>{conversation.name}</h4>
          <span className="last-message-time">{conversation.lastMessageTime}</span>
        </div>
        <div className="conversation-preview">
          <p>{conversation.lastMessage}</p>
          {conversation.unreadCount > 0 && (
            <span className="unread-badge">{conversation.unreadCount}</span>
          )}
        </div>
        <span className="conversation-subject">{conversation.subject}</span>
      </div>
    </div>
  );

  const Message = ({ message, isOwn }) => (
    <div className={`message ${isOwn ? 'own' : 'other'}`}>
      <div className="message-content">
        <p>{message.content}</p>
        <div className="message-meta">
          <span className="message-time">{formatTime(message.timestamp)}</span>
          {isOwn && getMessageStatus(message.status)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="chat">
      <div className="chat-sidebar">
        <div className="chat-header">
          <h2>Messages</h2>
          <button className="new-chat-btn">
            <MessageCircle size={20} />
          </button>
        </div>

        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="conversations-list">
          {filteredConversations.map(conversation => (
            <ConversationItem key={conversation.id} conversation={conversation} />
          ))}
        </div>
      </div>

      <div className="chat-main">
        {selectedConversation ? (
          <>
            <div className="chat-header-main">
              <div className="chat-partner-info">
                <img src={selectedConversation.avatar} alt={selectedConversation.name} />
                <div>
                  <h3>{selectedConversation.name}</h3>
                  <span className={`status ${selectedConversation.isOnline ? 'online' : 'offline'}`}>
                    {selectedConversation.isOnline ? 'Online' : 'Last seen 2 hours ago'}
                  </span>
                </div>
              </div>
              
              <div className="chat-actions">
                <button className="action-btn">
                  <Phone size={20} />
                </button>
                <button className="action-btn">
                  <Video size={20} />
                </button>
                <button className="action-btn">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            <div className="messages-container">
              {messages.map(message => (
                <Message 
                  key={message.id} 
                  message={message} 
                  isOwn={message.senderId === user.id}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="message-input-container">
              <button className="attachment-btn">
                <Paperclip size={20} />
              </button>
              
              <div className="message-input">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  rows="1"
                />
              </div>

              <button className="emoji-btn">
                <Smile size={20} />
              </button>

              <button 
                onClick={handleSendMessage}
                className="send-btn"
                disabled={!newMessage.trim()}
              >
                <Send size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className="no-conversation">
            <MessageCircle size={64} />
            <h3>Select a conversation</h3>
            <p>Choose a conversation from the sidebar to start messaging</p>
          </div>
        )}
      </div>

      <style>{`
        .chat {
          display: grid;
          grid-template-columns: 350px 1fr;
          height: calc(100vh - 140px);
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .chat-sidebar {
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        .chat-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-header h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
        }

        .new-chat-btn {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .new-chat-btn:hover {
          background: #2563eb;
        }

        .search-bar {
          position: relative;
          padding: 16px 20px;
          border-bottom: 1px solid #e2e8f0;
        }

        .search-bar svg {
          position: absolute;
          left: 32px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }

        .search-input {
          width: 100%;
          padding: 10px 16px 10px 40px;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          font-size: 0.875rem;
          background: #f8fafc;
        }

        .search-input:focus {
          outline: none;
          border-color: #3b82f6;
          background: white;
        }

        .conversations-list {
          flex: 1;
          overflow-y: auto;
        }

        .conversation-item {
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
          cursor: pointer;
          transition: background-color 0.2s ease;
          display: flex;
          gap: 12px;
        }

        .conversation-item:hover,
        .conversation-item.active {
          background-color: #f8fafc;
        }

        .conversation-item.active {
          border-right: 3px solid #3b82f6;
        }

        .conversation-avatar {
          position: relative;
        }

        .conversation-avatar img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }

        .online-indicator {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          background: #10b981;
          border: 2px solid white;
          border-radius: 50%;
        }

        .conversation-info {
          flex: 1;
          min-width: 0;
        }

        .conversation-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .conversation-header h4 {
          font-weight: 600;
          color: #1e293b;
          font-size: 0.875rem;
        }

        .last-message-time {
          font-size: 0.75rem;
          color: #6b7280;
        }

        .conversation-preview {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .conversation-preview p {
          color: #6b7280;
          font-size: 0.875rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex: 1;
        }

        .unread-badge {
          background: #3b82f6;
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 600;
          margin-left: 8px;
        }

        .conversation-subject {
          font-size: 0.75rem;
          color: #8b5cf6;
          background: #f3f4f6;
          padding: 2px 8px;
          border-radius: 12px;
          width: fit-content;
        }

        .chat-main {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .chat-header-main {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-partner-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .chat-partner-info img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
        }

        .chat-partner-info h3 {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 2px;
        }

        .status {
          font-size: 0.75rem;
        }

        .status.online {
          color: #10b981;
        }

        .status.offline {
          color: #6b7280;
        }

        .chat-actions {
          display: flex;
          gap: 8px;
        }

        .action-btn {
          background: none;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .message {
          display: flex;
        }

        .message.own {
          justify-content: flex-end;
        }

        .message-content {
          max-width: 70%;
          padding: 12px 16px;
          border-radius: 18px;
          position: relative;
        }

        .message.own .message-content {
          background: #3b82f6;
          color: white;
        }

        .message.other .message-content {
          background: #f1f5f9;
          color: #1e293b;
        }

        .message-content p {
          margin-bottom: 4px;
          line-height: 1.4;
        }

        .message-meta {
          display: flex;
          align-items: center;
          gap: 4px;
          justify-content: flex-end;
        }

        .message-time {
          font-size: 0.625rem;
          opacity: 0.7;
        }

        .message-meta svg {
          opacity: 0.7;
        }

        .message-input-container {
          padding: 20px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          align-items: flex-end;
          gap: 12px;
        }

        .attachment-btn,
        .emoji-btn {
          background: none;
          border: none;
          padding: 8px;
          cursor: pointer;
          color: #6b7280;
          transition: color 0.2s ease;
        }

        .attachment-btn:hover,
        .emoji-btn:hover {
          color: #3b82f6;
        }

        .message-input {
          flex: 1;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          padding: 12px 16px;
          background: #f8fafc;
        }

        .message-input textarea {
          width: 100%;
          border: none;
          background: none;
          resize: none;
          outline: none;
          font-family: inherit;
          font-size: 0.875rem;
          line-height: 1.4;
        }

        .send-btn {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .send-btn:hover:not(:disabled) {
          background: #2563eb;
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .no-conversation {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: #6b7280;
        }

        .no-conversation h3 {
          margin: 16px 0 8px;
          color: #374151;
        }

        @media (max-width: 768px) {
          .chat {
            grid-template-columns: 1fr;
            height: calc(100vh - 120px);
          }

          .chat-sidebar {
            display: ${selectedConversation ? 'none' : 'flex'};
          }

          .chat-main {
            display: ${selectedConversation ? 'flex' : 'none'};
          }

          .message-content {
            max-width: 85%;
          }
        }
      `}</style>
    </div>
  );
};

export default Chat;