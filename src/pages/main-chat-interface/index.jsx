import React, { useState, useEffect, useCallback } from 'react';
import Header from '../../components/ui/Header';
import ChatHeader from './components/ChatHeader';
import WelcomeScreen from './components/WelcomeScreen';
import ChatContainer from './components/ChatContainer';
import ChatInput from './components/ChatInput';
import ErrorBoundary from '../../components/ErrorBoundary';

const MainChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [conversationTitle, setConversationTitle] = useState('');

  // Mock AI responses for demonstration
  const mockResponses = [
    `Great question! Let me break this down for you:\n\nReact hooks are functions that let you "hook into" React state and lifecycle features from functional components. Here are the most commonly used hooks:\n\n**useState**: Manages component state\n**useEffect**: Handles side effects and lifecycle events\n**useContext**: Accesses React context\n**useCallback**: Memoizes functions\n**useMemo**: Memoizes expensive calculations\n\nHooks follow two main rules:\n1. Only call hooks at the top level of your React function\n2. Only call hooks from React functions\n\nWould you like me to show you specific examples of any of these hooks?`,
    
    `Excellent question! Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed.\n\nHere's how it works:\n\n**1. Data Collection**: Gather relevant data for training\n**2. Algorithm Selection**: Choose appropriate ML algorithms\n**3. Training**: Feed data to the algorithm to learn patterns\n**4. Validation**: Test the model's accuracy\n**5. Deployment**: Use the trained model for predictions\n\n**Types of ML**:\n• Supervised Learning (labeled data)\n• Unsupervised Learning (pattern discovery)\n• Reinforcement Learning (reward-based)\n\nThe key is that the system improves its performance on a specific task through experience, rather than following pre-programmed instructions.`,
    
    `Here's a clean Python function to sort a list with multiple approaches:\n\n\`\`\`python\ndef sort_list(data, reverse=False, key_func=None):\n    """\n    Sort a list with various options\n    \n    Args:\n        data: List to sort\n        reverse: Sort in descending order if True\n        key_func: Function to extract comparison key\n    \n    Returns:\n        Sorted list\n    """\n    return sorted(data, reverse=reverse, key=key_func)\n\n# Examples:\nnumbers = [64, 34, 25, 12, 22, 11, 90]\nsorted_numbers = sort_list(numbers)\nprint(sorted_numbers)  # [11, 12, 22, 25, 34, 64, 90]\n\n# Sort strings by length\nwords = ['python', 'ai', 'machine', 'learning']\nsorted_by_length = sort_list(words, key_func=len)\nprint(sorted_by_length)  # ['ai', 'python', 'machine', 'learning']\n\`\`\`\n\nThis function is flexible and handles different data types efficiently!`,
    
    `Quantum computing is fascinating! Let me explain it in simple terms:\n\n**Classical vs Quantum**:\n• Classical computers use bits (0 or 1)\n• Quantum computers use quantum bits (qubits) that can be 0, 1, or both simultaneously\n\n**Key Principles**:\n\n**Superposition**: Qubits can exist in multiple states at once, like a coin spinning in the air\n\n**Entanglement**: Qubits can be mysteriously connected, where measuring one instantly affects another\n\n**Interference**: Quantum states can amplify correct answers and cancel out wrong ones\n\n**Real-World Applications**:\n• Drug discovery and molecular modeling\n• Cryptography and security\n• Financial modeling\n• Weather prediction\n• Artificial intelligence optimization\n\n**Current Limitations**:\n• Extremely sensitive to environmental interference\n• Requires near absolute zero temperatures\n• Error rates are still high\n\nThink of it as nature's way of parallel processing - solving many possibilities simultaneously!`
  ];

  // Generate conversation ID
  const generateConversationId = () => {
    return `conv_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`;
  };

  // Generate conversation title from first message
  const generateTitle = (firstMessage) => {
    const words = firstMessage?.split(' ')?.slice(0, 6);
    return words?.join(' ') + (firstMessage?.split(' ')?.length > 6 ? '...' : '');
  };

  // Simulate AI response
  const simulateAIResponse = useCallback(async (userMessage) => {
    setIsTyping(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    
    // Select response based on keywords or use random
    let response = mockResponses?.[Math.floor(Math.random() * mockResponses?.length)];
    
    if (userMessage?.toLowerCase()?.includes('react') || userMessage?.toLowerCase()?.includes('hook')) {
      response = mockResponses?.[0];
    } else if (userMessage?.toLowerCase()?.includes('machine learning') || userMessage?.toLowerCase()?.includes('ml')) {
      response = mockResponses?.[1];
    } else if (userMessage?.toLowerCase()?.includes('python') || userMessage?.toLowerCase()?.includes('sort')) {
      response = mockResponses?.[2];
    } else if (userMessage?.toLowerCase()?.includes('quantum')) {
      response = mockResponses?.[3];
    }
    
    setIsTyping(false);
    
    const aiMessage = {
      id: `ai_${Date.now()}`,
      content: response,
      isUser: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  }, []);

  // Handle sending message
  const handleSendMessage = useCallback(async (messageContent) => {
    if (!messageContent?.trim() || isLoading) return;

    // Create conversation ID if this is the first message
    let currentConversationId = conversationId;
    if (!currentConversationId) {
      currentConversationId = generateConversationId();
      setConversationId(currentConversationId);
      setConversationTitle(generateTitle(messageContent));
    }

    // Add user message
    const userMessage = {
      id: `user_${Date.now()}`,
      content: messageContent,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response
    try {
      await simulateAIResponse(messageContent);
    } catch (error) {
      console.error('Error generating AI response:', error);
      setIsLoading(false);
      setIsTyping(false);
      
      // Add error message
      const errorMessage = {
        id: `error_${Date.now()}`,
        content: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  }, [conversationId, isLoading, simulateAIResponse]);

  // Handle starting conversation from welcome screen
  const handleStartConversation = useCallback((prompt) => {
    handleSendMessage(prompt);
  }, [handleSendMessage]);

  // Handle clearing chat
  const handleClearChat = useCallback(() => {
    if (window.confirm('Are you sure you want to clear this conversation? This action cannot be undone.')) {
      setMessages([]);
      setConversationId(null);
      setConversationTitle('');
      setIsLoading(false);
      setIsTyping(false);
    }
  }, []);

  // Handle saving conversation
  const handleSaveConversation = useCallback(() => {
    if (messages?.length === 0) return;

    const conversation = {
      id: conversationId,
      title: conversationTitle,
      messages: messages,
      createdAt: new Date()?.toISOString(),
      messageCount: messages?.length
    };

    // Save to localStorage (in a real app, this would be an API call)
    const savedConversations = JSON.parse(localStorage.getItem('chatflow_conversations') || '[]');
    const existingIndex = savedConversations?.findIndex(conv => conv?.id === conversationId);
    
    if (existingIndex >= 0) {
      savedConversations[existingIndex] = conversation;
    } else {
      savedConversations?.unshift(conversation);
    }
    
    localStorage.setItem('chatflow_conversations', JSON.stringify(savedConversations));
    
    // Show success feedback (in a real app, you might use a toast notification)
    alert('Conversation saved successfully!');
  }, [messages, conversationId, conversationTitle]);

  // Handle error boundary retry
  const handleErrorRetry = useCallback(() => {
    setIsLoading(false);
    setIsTyping(false);
  }, []);

  // Load saved conversation if coming from history (future feature)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const loadConversationId = urlParams?.get('conversation');
    
    if (loadConversationId) {
      const savedConversations = JSON.parse(localStorage.getItem('chatflow_conversations') || '[]');
      const conversation = savedConversations?.find(conv => conv?.id === loadConversationId);
      
      if (conversation) {
        setMessages(conversation?.messages);
        setConversationId(conversation?.id);
        setConversationTitle(conversation?.title);
      }
    }
  }, []);

  const showWelcome = messages?.length === 0 && !isLoading && !isTyping;

  return (
    <ErrorBoundary onRetry={handleErrorRetry}>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        
        <div className="flex-1 flex flex-col pt-16">
          <ChatHeader
            onClearChat={handleClearChat}
            onSaveConversation={handleSaveConversation}
            onViewHistory={() => {}}
            messageCount={messages?.length}
            isLoading={isLoading}
            conversationTitle={conversationTitle}
          />
          
          <div className="flex-1 flex flex-col overflow-hidden">
            {showWelcome ? (
              <WelcomeScreen onStartConversation={handleStartConversation} />
            ) : (
              <ChatContainer 
                messages={messages} 
                isTyping={isTyping}
              />
            )}
            
            <ChatInput
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              disabled={isTyping}
            />
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default MainChatInterface;