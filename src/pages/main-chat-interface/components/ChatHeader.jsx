import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ChatHeader = ({ 
  onClearChat, 
  onSaveConversation, 
  onViewHistory, 
  messageCount, 
  isLoading,
  conversationTitle 
}) => {
  const handleNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="border-b border-border bg-card/95 backdrop-blur-sm sticky top-16 z-10">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Conversation Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">
                {conversationTitle || 'New Conversation'}
              </span>
            </div>
            
            {messageCount > 0 && (
              <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                {messageCount} {messageCount === 1 ? 'message' : 'messages'}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Save Conversation */}
            {messageCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onSaveConversation}
                disabled={isLoading}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="Bookmark" size={16} />
                <span className="hidden sm:inline ml-2">Save</span>
              </Button>
            )}

            {/* View History */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/chat-history-dashboard')}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="History" size={16} />
              <span className="hidden sm:inline ml-2">History</span>
            </Button>

            {/* Clear Chat */}
            {messageCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearChat}
                disabled={isLoading}
                className="text-muted-foreground hover:text-destructive"
              >
                <Icon name="Trash2" size={16} />
                <span className="hidden sm:inline ml-2">Clear</span>
              </Button>
            )}
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={12} />
              <span>AI Model: GPT-4</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>Response time: &lt;2s</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-xs">
            <div className="flex items-center space-x-1 text-success">
              <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
              <span>Online</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;