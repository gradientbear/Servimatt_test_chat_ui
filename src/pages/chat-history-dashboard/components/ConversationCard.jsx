import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationCard = ({ 
  conversation, 
  isSelected, 
  onSelect, 
  onDelete, 
  onExport,
  onView 
}) => {
  const formatDate = (date) => {
    const now = new Date();
    const conversationDate = new Date(date);
    const diffInHours = (now - conversationDate) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return conversationDate?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else if (diffInHours < 168) { // 7 days
      return conversationDate?.toLocaleDateString('en-US', { 
        weekday: 'short' 
      });
    } else {
      return conversationDate?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'General': 'bg-blue-100 text-blue-800 border-blue-200',
      'Technical': 'bg-green-100 text-green-800 border-green-200',
      'Creative': 'bg-purple-100 text-purple-800 border-purple-200',
      'Business': 'bg-orange-100 text-orange-800 border-orange-200',
      'Research': 'bg-indigo-100 text-indigo-800 border-indigo-200'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div 
      className={`group relative bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all duration-normal cursor-pointer ${
        isSelected ? 'ring-2 ring-primary border-primary' : ''
      }`}
      onClick={() => onView(conversation?.id)}
    >
      {/* Selection Checkbox */}
      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-fast">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => {
            e?.stopPropagation();
            onSelect(conversation?.id);
          }}
          className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
        />
      </div>
      {/* Header */}
      <div className="flex items-start justify-between mb-3 ml-6">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-foreground truncate">
            {conversation?.title}
          </h3>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs text-muted-foreground">
              {formatDate(conversation?.timestamp)}
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">
              {conversation?.messageCount} messages
            </span>
          </div>
        </div>
        
        {/* Actions Menu */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-fast">
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e?.stopPropagation();
                onExport(conversation?.id);
              }}
            >
              <Icon name="Download" size={14} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={(e) => {
                e?.stopPropagation();
                onDelete(conversation?.id);
              }}
            >
              <Icon name="Trash2" size={14} />
            </Button>
          </div>
        </div>
      </div>
      {/* Category Tag */}
      <div className="mb-3 ml-6">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(conversation?.category)}`}>
          {conversation?.category}
        </span>
      </div>
      {/* Preview */}
      <div className="ml-6">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {conversation?.preview}
        </p>
      </div>
      {/* Footer Stats */}
      <div className="flex items-center justify-between mt-3 ml-6">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="MessageSquare" size={12} />
            <span>{conversation?.messageCount}</span>
          </div>
          {conversation?.hasAttachments && (
            <div className="flex items-center space-x-1">
              <Icon name="Paperclip" size={12} />
              <span>{conversation?.attachmentCount}</span>
            </div>
          )}
          {conversation?.isFavorite && (
            <div className="flex items-center space-x-1 text-yellow-600">
              <Icon name="Star" size={12} />
            </div>
          )}
        </div>
        
        <div className="text-xs text-muted-foreground">
          {conversation?.duration}
        </div>
      </div>
    </div>
  );
};

export default ConversationCard;