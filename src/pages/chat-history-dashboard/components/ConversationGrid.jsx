import React from 'react';
import ConversationCard from './ConversationCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationGrid = ({ 
  conversations, 
  selectedConversations, 
  onSelectConversation, 
  onDeleteConversation, 
  onExportConversation,
  onViewConversation,
  loading,
  error 
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4 animate-pulse">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </div>
              <div className="h-8 w-16 bg-muted rounded"></div>
            </div>
            <div className="h-6 bg-muted rounded w-20 mb-3"></div>
            <div className="space-y-2">
              <div className="h-3 bg-muted rounded"></div>
              <div className="h-3 bg-muted rounded w-4/5"></div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex space-x-4">
                <div className="h-3 bg-muted rounded w-12"></div>
                <div className="h-3 bg-muted rounded w-8"></div>
              </div>
              <div className="h-3 bg-muted rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
          <Icon name="AlertCircle" size={24} className="text-destructive" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Failed to Load Conversations
        </h3>
        <p className="text-muted-foreground mb-4 max-w-md">
          We encountered an error while loading your conversation history. Please try again.
        </p>
        <Button
          variant="outline"
          onClick={() => window.location?.reload()}
          className="flex items-center space-x-2"
        >
          <Icon name="RefreshCw" size={16} />
          <span>Retry</span>
        </Button>
      </div>
    );
  }

  if (conversations?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="MessageSquare" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          No Conversations Found
        </h3>
        <p className="text-muted-foreground mb-4 max-w-md">
          You haven't started any conversations yet, or no conversations match your current filters.
        </p>
        <Button
          variant="default"
          onClick={() => window.location.href = '/main-chat-interface'}
          className="flex items-center space-x-2"
        >
          <Icon name="Plus" size={16} />
          <span>Start New Conversation</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {conversations?.map((conversation) => (
        <ConversationCard
          key={conversation?.id}
          conversation={conversation}
          isSelected={selectedConversations?.includes(conversation?.id)}
          onSelect={onSelectConversation}
          onDelete={onDeleteConversation}
          onExport={onExportConversation}
          onView={onViewConversation}
        />
      ))}
    </div>
  );
};

export default ConversationGrid;