import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SearchAndFilters = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFiltersChange,
  onClearFilters,
  totalResults 
}) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'general', label: 'General' },
    { value: 'technical', label: 'Technical' },
    { value: 'creative', label: 'Creative' },
    { value: 'business', label: 'Business' },
    { value: 'research', label: 'Research' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'year', label: 'This Year' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'mostMessages', label: 'Most Messages' },
    { value: 'alphabetical', label: 'Alphabetical' },
    { value: 'duration', label: 'Longest Duration' }
  ];

  const lengthOptions = [
    { value: 'all', label: 'Any Length' },
    { value: 'short', label: 'Short (1-5 messages)' },
    { value: 'medium', label: 'Medium (6-20 messages)' },
    { value: 'long', label: 'Long (21+ messages)' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = () => {
    return filters?.category !== 'all' || 
           filters?.dateRange !== 'all' || 
           filters?.length !== 'all' ||
           filters?.hasAttachments ||
           filters?.isFavorite;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Search Bar */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon name="Search" size={16} className="text-muted-foreground" />
        </div>
        <Input
          type="search"
          placeholder="Search conversations by title, content, or keywords..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="pl-10 pr-4"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute inset-y-0 right-0 h-full w-10 text-muted-foreground hover:text-foreground"
            onClick={() => onSearchChange('')}
          >
            <Icon name="X" size={16} />
          </Button>
        )}
      </div>
      {/* Filter Toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
            className="flex items-center space-x-2"
          >
            <Icon name="Filter" size={16} />
            <span>Filters</span>
            <Icon 
              name={isFiltersExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </Button>
          
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={14} className="mr-1" />
              Clear Filters
            </Button>
          )}
        </div>

        <div className="text-sm text-muted-foreground">
          {totalResults} conversation{totalResults !== 1 ? 's' : ''} found
        </div>
      </div>
      {/* Expanded Filters */}
      {isFiltersExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
          <Select
            label="Category"
            options={categoryOptions}
            value={filters?.category}
            onChange={(value) => handleFilterChange('category', value)}
          />

          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
          />

          <Select
            label="Sort By"
            options={sortOptions}
            value={filters?.sortBy}
            onChange={(value) => handleFilterChange('sortBy', value)}
          />

          <Select
            label="Length"
            options={lengthOptions}
            value={filters?.length}
            onChange={(value) => handleFilterChange('length', value)}
          />

          {/* Additional Filter Options */}
          <div className="md:col-span-2 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.hasAttachments}
                  onChange={(e) => handleFilterChange('hasAttachments', e?.target?.checked)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-foreground">Has Attachments</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.isFavorite}
                  onChange={(e) => handleFilterChange('isFavorite', e?.target?.checked)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-foreground">Favorites Only</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilters;