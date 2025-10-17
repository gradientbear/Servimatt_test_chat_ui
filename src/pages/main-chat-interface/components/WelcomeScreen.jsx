import React from 'react';
import Icon from '../../../components/AppIcon';


const WelcomeScreen = ({ onStartConversation }) => {
  const features = [
    {
      icon: 'MessageSquare',
      title: 'Natural Conversations',
      description: 'Engage in fluid, context-aware discussions with advanced AI'
    },
    {
      icon: 'Zap',
      title: 'Instant Responses',
      description: 'Get intelligent answers in under 2 seconds'
    },
    {
      icon: 'History',
      title: 'Conversation Memory',
      description: 'Your chat history is automatically saved and searchable'
    },
    {
      icon: 'Shield',
      title: 'Privacy First',
      description: 'Your conversations are secure and never shared'
    }
  ];

  const examplePrompts = [
    {
      category: 'Technical',
      prompts: [
        'Explain React hooks with examples',
        'How does machine learning work?',
        'Best practices for API design'
      ]
    },
    {
      category: 'Creative',
      prompts: [
        'Write a short story about AI',
        'Generate ideas for a mobile app',
        'Create a marketing strategy'
      ]
    },
    {
      category: 'Learning',
      prompts: [
        'Teach me about quantum physics',
        'Explain blockchain technology',
        'How to improve problem-solving skills'
      ]
    }
  ];

  const handlePromptClick = (prompt) => {
    onStartConversation(prompt);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Welcome Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                <Icon name="Bot" size={32} className="text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                <Icon name="Sparkles" size={12} className="text-white" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Welcome to ChatFlow AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your intelligent conversation partner. Ask questions, explore ideas, and get instant, 
            thoughtful responses powered by advanced AI technology.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features?.map((feature, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-normal hover-lift"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                <Icon name={feature?.icon} size={24} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Example Prompts */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground text-center mb-8">
            Get Started with These Examples
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {examplePrompts?.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-4">
                <h3 className="font-medium text-foreground flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>{category?.category}</span>
                </h3>
                
                <div className="space-y-2">
                  {category?.prompts?.map((prompt, promptIndex) => (
                    <button
                      key={promptIndex}
                      onClick={() => handlePromptClick(prompt)}
                      className="w-full text-left p-3 bg-muted hover:bg-muted/80 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-all duration-fast border border-transparent hover:border-primary/20 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex-1">{prompt}</span>
                        <Icon 
                          name="ArrowRight" 
                          size={14} 
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-fast text-primary" 
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Ready to start your first conversation? Type your question below or click on any example above.
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Shield" size={12} />
              <span>Secure & Private</span>
            </div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={12} />
              <span>Instant Responses</span>
            </div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>24/7 Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;