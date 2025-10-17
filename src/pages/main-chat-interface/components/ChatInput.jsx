import React, { useState, useRef, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ChatInput = ({ onSendMessage, isLoading, disabled }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !isLoading && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e?.target?.value);
    
    // Auto-resize textarea
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef?.current?.scrollHeight, 120) + 'px';
    }
  };

  const suggestedPrompts = [
    "Explain quantum computing in simple terms",
    "Write a Python function to sort a list",
    "What are the benefits of React hooks?",
    "How does machine learning work?"
  ];

  const handleSuggestedPrompt = (prompt) => {
    setMessage(prompt);
    if (textareaRef?.current) {
      textareaRef?.current?.focus();
    }
  };

  return (
    <div className="border-t border-border bg-card">
      {/* Suggested Prompts */}
      {message === '' && (
        <div className="px-6 py-4 border-b border-border">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Lightbulb" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Try asking:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts?.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedPrompt(prompt)}
                className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground px-3 py-2 rounded-full transition-colors duration-fast border border-border hover:border-primary/20"
                disabled={isLoading || disabled}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Input Area */}
      <form onSubmit={handleSubmit} className="px-6 py-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
              className="w-full resize-none border border-border rounded-xl px-4 py-3 pr-12 text-sm bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-fast min-h-[44px] max-h-[120px]"
              disabled={isLoading || disabled}
              rows={1}
            />
            
            {/* Character count */}
            <div className="absolute bottom-2 right-3 text-xs text-muted-foreground">
              {message?.length}/2000
            </div>
          </div>
          
          <Button
            type="submit"
            size="icon"
            disabled={!message?.trim() || isLoading || disabled}
            loading={isLoading}
            className="flex-shrink-0 h-11 w-11"
          >
            <Icon name="Send" size={18} />
          </Button>
        </div>
        
        {/* Input hints */}
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Icon name="CornerDownLeft" size={12} />
              <span>Send</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="CornerDownLeft" size={12} />
              <span>+ Shift for new line</span>
            </span>
          </div>
          
          {message?.length > 1800 && (
            <span className="text-warning">
              {2000 - message?.length} characters remaining
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default ChatInput;