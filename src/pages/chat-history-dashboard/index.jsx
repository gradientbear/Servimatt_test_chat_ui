import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import SearchAndFilters from './components/SearchAndFilters';
import BulkActions from './components/BulkActions';
import ConversationGrid from './components/ConversationGrid';
import StatsOverview from './components/StatsOverview';
import ViewModeToggle from './components/ViewModeToggle';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ChatHistoryDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    category: 'all',
    dateRange: 'all',
    sortBy: 'newest',
    length: 'all',
    hasAttachments: false,
    isFavorite: false
  });

  // Mock conversation data
  const mockConversations = [
    {
      id: 'conv-001',
      title: 'React Performance Optimization Strategies',
      category: 'Technical',
      timestamp: new Date('2025-10-16T14:30:00'),
      messageCount: 15,
      duration: '25 min',
      preview: 'Discussing various techniques for optimizing React applications including memoization, code splitting, and lazy loading. We covered useMemo, useCallback, and React.memo patterns.',
      hasAttachments: true,
      attachmentCount: 3,
      isFavorite: true
    },
    {
      id: 'conv-002',
      title: 'Creative Writing: Sci-Fi Short Story Ideas',
      category: 'Creative',
      timestamp: new Date('2025-10-16T10:15:00'),
      messageCount: 8,
      duration: '18 min',
      preview: 'Brainstorming unique concepts for science fiction short stories. Explored themes of AI consciousness, time travel paradoxes, and dystopian societies.',
      hasAttachments: false,
      attachmentCount: 0,
      isFavorite: false
    },
    {
      id: 'conv-003',
      title: 'Business Plan Review and Market Analysis',
      category: 'Business',
      timestamp: new Date('2025-10-15T16:45:00'),
      messageCount: 22,
      duration: '42 min',
      preview: 'Comprehensive review of startup business plan including market research, competitive analysis, financial projections, and go-to-market strategy.',
      hasAttachments: true,
      attachmentCount: 5,
      isFavorite: true
    },
    {
      id: 'conv-004',
      title: 'Machine Learning Model Evaluation',
      category: 'Research',
      timestamp: new Date('2025-10-15T09:20:00'),
      messageCount: 12,
      duration: '30 min',
      preview: 'Analyzing different metrics for evaluating machine learning models. Discussed precision, recall, F1-score, and ROC curves for classification problems.',
      hasAttachments: false,
      attachmentCount: 0,
      isFavorite: false
    },
    {
      id: 'conv-005',
      title: 'Daily Productivity Tips and Habits',
      category: 'General',
      timestamp: new Date('2025-10-14T11:30:00'),
      messageCount: 6,
      duration: '12 min',
      preview: 'Simple conversation about building better daily habits, time management techniques, and productivity tools for remote work.',
      hasAttachments: false,
      attachmentCount: 0,
      isFavorite: false
    },
    {
      id: 'conv-006',
      title: 'Advanced CSS Grid Layout Techniques',
      category: 'Technical',
      timestamp: new Date('2025-10-14T08:15:00'),
      messageCount: 18,
      duration: '35 min',
      preview: 'Deep dive into CSS Grid properties, responsive design patterns, and complex layout solutions. Covered grid-template-areas and auto-placement algorithms.',
      hasAttachments: true,
      attachmentCount: 2,
      isFavorite: true
    },
    {
      id: 'conv-007',
      title: 'Investment Portfolio Diversification',
      category: 'Business',
      timestamp: new Date('2025-10-13T15:00:00'),
      messageCount: 14,
      duration: '28 min',
      preview: 'Discussion about portfolio allocation strategies, risk management, and different asset classes including stocks, bonds, and alternative investments.',
      hasAttachments: false,
      attachmentCount: 0,
      isFavorite: false
    },
    {
      id: 'conv-008',
      title: 'Character Development in Fiction Writing',
      category: 'Creative',
      timestamp: new Date('2025-10-13T12:45:00'),
      messageCount: 10,
      duration: '22 min',
      preview: 'Exploring techniques for creating compelling fictional characters, including backstory development, character arcs, and dialogue authenticity.',
      hasAttachments: false,
      attachmentCount: 0,
      isFavorite: false
    }
  ];

  // Mock stats data
  const mockStats = {
    totalConversations: 47,
    thisWeek: 12,
    totalMessages: 324,
    avgDuration: '23 min'
  };

  // Filter and search conversations
  const filteredConversations = useMemo(() => {
    let filtered = [...mockConversations];

    // Apply search filter
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(conv => 
        conv?.title?.toLowerCase()?.includes(query) ||
        conv?.preview?.toLowerCase()?.includes(query) ||
        conv?.category?.toLowerCase()?.includes(query)
      );
    }

    // Apply category filter
    if (filters?.category !== 'all') {
      filtered = filtered?.filter(conv => 
        conv?.category?.toLowerCase() === filters?.category?.toLowerCase()
      );
    }

    // Apply date range filter
    if (filters?.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters?.dateRange) {
        case 'today':
          filterDate?.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate?.setDate(now?.getDate() - 7);
          break;
        case 'month':
          filterDate?.setMonth(now?.getMonth() - 1);
          break;
        case 'quarter':
          filterDate?.setMonth(now?.getMonth() - 3);
          break;
        case 'year':
          filterDate?.setFullYear(now?.getFullYear() - 1);
          break;
      }
      
      filtered = filtered?.filter(conv => conv?.timestamp >= filterDate);
    }

    // Apply length filter
    if (filters?.length !== 'all') {
      filtered = filtered?.filter(conv => {
        const count = conv?.messageCount;
        switch (filters?.length) {
          case 'short': return count <= 5;
          case 'medium': return count >= 6 && count <= 20;
          case 'long': return count >= 21;
          default: return true;
        }
      });
    }

    // Apply attachment filter
    if (filters?.hasAttachments) {
      filtered = filtered?.filter(conv => conv?.hasAttachments);
    }

    // Apply favorite filter
    if (filters?.isFavorite) {
      filtered = filtered?.filter(conv => conv?.isFavorite);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'newest':
          return new Date(b.timestamp) - new Date(a.timestamp);
        case 'oldest':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'mostMessages':
          return b?.messageCount - a?.messageCount;
        case 'alphabetical':
          return a?.title?.localeCompare(b?.title);
        case 'duration':
          return parseInt(b?.duration) - parseInt(a?.duration);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, filters]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Handle conversation selection
  const handleSelectConversation = (conversationId) => {
    setSelectedConversations(prev => 
      prev?.includes(conversationId)
        ? prev?.filter(id => id !== conversationId)
        : [...prev, conversationId]
    );
  };

  const handleSelectAll = () => {
    setSelectedConversations(filteredConversations?.map(conv => conv?.id));
  };

  const handleDeselectAll = () => {
    setSelectedConversations([]);
  };

  // Handle bulk actions
  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedConversations?.length} conversation(s)?`)) {
      // In a real app, this would make an API call
      console.log('Deleting conversations:', selectedConversations);
      setSelectedConversations([]);
    }
  };

  const handleBulkExport = (format) => {
    console.log(`Exporting ${selectedConversations?.length} conversations in ${format} format`);
    // In a real app, this would trigger a download
    setSelectedConversations([]);
  };

  const handleBulkCategorize = (category) => {
    console.log(`Categorizing ${selectedConversations?.length} conversations as ${category}`);
    // In a real app, this would update the conversations
    setSelectedConversations([]);
  };

  // Handle individual actions
  const handleDeleteConversation = (conversationId) => {
    if (window.confirm('Are you sure you want to delete this conversation?')) {
      console.log('Deleting conversation:', conversationId);
    }
  };

  const handleExportConversation = (conversationId) => {
    console.log('Exporting conversation:', conversationId);
  };

  const handleViewConversation = (conversationId) => {
    // Navigate to chat interface with this conversation
    window.location.href = `/main-chat-interface?conversation=${conversationId}`;
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      dateRange: 'all',
      sortBy: 'newest',
      length: 'all',
      hasAttachments: false,
      isFavorite: false
    });
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-foreground mb-2">
                Chat History
              </h1>
              <p className="text-muted-foreground">
                Manage and explore your conversation history
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <ViewModeToggle 
                viewMode={viewMode} 
                onViewModeChange={setViewMode} 
              />
              <Button
                variant="default"
                onClick={() => window.location.href = '/main-chat-interface'}
                className="flex items-center space-x-2"
              >
                <Icon name="Plus" size={16} />
                <span>New Chat</span>
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <StatsOverview stats={mockStats} />

          {/* Search and Filters */}
          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={handleClearFilters}
            totalResults={filteredConversations?.length}
          />

          {/* Bulk Actions */}
          <BulkActions
            selectedCount={selectedConversations?.length}
            totalCount={filteredConversations?.length}
            onSelectAll={handleSelectAll}
            onDeselectAll={handleDeselectAll}
            onBulkDelete={handleBulkDelete}
            onBulkExport={handleBulkExport}
            onBulkCategorize={handleBulkCategorize}
          />

          {/* Conversations Grid */}
          <ConversationGrid
            conversations={filteredConversations}
            selectedConversations={selectedConversations}
            onSelectConversation={handleSelectConversation}
            onDeleteConversation={handleDeleteConversation}
            onExportConversation={handleExportConversation}
            onViewConversation={handleViewConversation}
            loading={loading}
            error={error}
          />

          {/* Load More Button (for pagination) */}
          {!loading && filteredConversations?.length > 0 && (
            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                className="flex items-center space-x-2"
                onClick={() => console.log('Load more conversations')}
              >
                <Icon name="ChevronDown" size={16} />
                <span>Load More Conversations</span>
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChatHistoryDashboard;