import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ViewModeToggle = ({ viewMode, onViewModeChange }) => {
  const viewModes = [
    { id: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { id: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
      {viewModes?.map((mode) => (
        <Button
          key={mode?.id}
          variant={viewMode === mode?.id ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onViewModeChange(mode?.id)}
          className={`flex items-center space-x-2 px-3 py-2 ${
            viewMode === mode?.id 
              ? 'bg-background shadow-sm' 
              : 'hover:bg-background/50'
          }`}
        >
          <Icon name={mode?.icon} size={16} />
          <span className="hidden sm:inline">{mode?.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default ViewModeToggle;