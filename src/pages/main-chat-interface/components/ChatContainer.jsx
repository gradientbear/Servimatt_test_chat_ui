import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

const ChatContainer = ({ messages, isTyping }) => {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleScroll = () => {
    // Add scroll position tracking for future features like "scroll to bottom" button
    if (containerRef?.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef?.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      // This could be used to show/hide a "scroll to bottom" button
    }
  };

  if (messages?.length === 0 && !isTyping) {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-y-auto px-6 py-6 space-y-1"
      onScroll={handleScroll}
    >
      <div className="max-w-4xl mx-auto">
        {messages?.map((message, index) => (
          <MessageBubble
            key={message?.id || index}
            message={message?.content}
            isUser={message?.isUser}
            timestamp={message?.timestamp}
          />
        ))}
        
        {isTyping && (
          <MessageBubble
            message=""
            isUser={false}
            timestamp={null}
            isTyping={true}
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatContainer;