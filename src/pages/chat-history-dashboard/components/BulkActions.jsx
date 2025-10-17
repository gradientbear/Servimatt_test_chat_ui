import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({ 
  selectedCount, 
  onSelectAll, 
  onDeselectAll, 
  onBulkDelete, 
  onBulkExport,
  onBulkCategorize,
  totalCount 
}) => {
  const [exportFormat, setExportFormat] = useState('json');
  const [newCategory, setNewCategory] = useState('');
  const [showCategorySelect, setShowCategorySelect] = useState(false);

  const exportFormatOptions = [
    { value: 'json', label: 'JSON Format' },
    { value: 'txt', label: 'Plain Text' },
    { value: 'md', label: 'Markdown' },
    { value: 'pdf', label: 'PDF Document' }
  ];

  const categoryOptions = [
    { value: 'general', label: 'General' },
    { value: 'technical', label: 'Technical' },
    { value: 'creative', label: 'Creative' },
    { value: 'business', label: 'Business' },
    { value: 'research', label: 'Research' }
  ];

  const handleBulkExport = () => {
    onBulkExport(exportFormat);
  };

  const handleBulkCategorize = () => {
    if (newCategory) {
      onBulkCategorize(newCategory);
      setNewCategory('');
      setShowCategorySelect(false);
    }
  };

  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Selection Info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {selectedCount} of {totalCount} selected
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSelectAll}
              className="text-primary hover:text-primary/80"
            >
              Select All
            </Button>
            <span className="text-muted-foreground">•</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDeselectAll}
              className="text-muted-foreground hover:text-foreground"
            >
              Deselect All
            </Button>
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Export Action */}
          <div className="flex items-center space-x-2">
            <Select
              options={exportFormatOptions}
              value={exportFormat}
              onChange={setExportFormat}
              className="w-32"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleBulkExport}
              className="flex items-center space-x-2"
            >
              <Icon name="Download" size={14} />
              <span>Export</span>
            </Button>
          </div>

          {/* Categorize Action */}
          <div className="flex items-center space-x-2">
            {showCategorySelect ? (
              <>
                <Select
                  options={categoryOptions}
                  value={newCategory}
                  onChange={setNewCategory}
                  placeholder="Select category"
                  className="w-32"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkCategorize}
                  disabled={!newCategory}
                >
                  Apply
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowCategorySelect(false);
                    setNewCategory('');
                  }}
                >
                  <Icon name="X" size={14} />
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCategorySelect(true)}
                className="flex items-center space-x-2"
              >
                <Icon name="Tag" size={14} />
                <span>Categorize</span>
              </Button>
            )}
          </div>

          {/* Delete Action */}
          <Button
            variant="destructive"
            size="sm"
            onClick={onBulkDelete}
            className="flex items-center space-x-2"
          >
            <Icon name="Trash2" size={14} />
            <span>Delete</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;