import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Chat', href: '/main-chat-interface', icon: 'MessageSquare' },
    { name: 'History', href: '/chat-history-dashboard', icon: 'History' },
  ];

  const moreMenuItems = [
    { name: 'Settings', href: '/settings', icon: 'Settings' },
    { name: 'Help', href: '/help', icon: 'HelpCircle' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (href) => {
    window.location.href = href;
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-fixed bg-card/95 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <div 
            className="flex items-center space-x-3 cursor-pointer hover-lift"
            onClick={() => handleNavigation('/main-chat-interface')}
          >
            <div className="relative">
              <svg 
                width="32" 
                height="32" 
                viewBox="0 0 32 32" 
                className="text-primary"
                fill="none"
              >
                <rect 
                  x="4" 
                  y="8" 
                  width="24" 
                  height="16" 
                  rx="8" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  fill="none"
                />
                <circle 
                  cx="12" 
                  cy="16" 
                  r="2" 
                  fill="currentColor"
                />
                <circle 
                  cx="20" 
                  cy="16" 
                  r="2" 
                  fill="currentColor"
                />
                <path 
                  d="M8 20c2-2 6-2 8 0" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-gentle"></div>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground tracking-tight">
                ChatFlow AI
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">
                Intelligent Conversations
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.name}
              variant="ghost"
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-normal"
              onClick={() => handleNavigation(item?.href)}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.name}</span>
            </Button>
          ))}
          
          {/* More Menu */}
          <div className="relative group">
            <Button
              variant="ghost"
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-normal"
            >
              <Icon name="MoreHorizontal" size={16} />
              <span>More</span>
            </Button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-md shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-fast z-dropdown">
              <div className="py-1">
                {moreMenuItems?.map((item) => (
                  <button
                    key={item?.name}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-fast"
                    onClick={() => handleNavigation(item?.href)}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-3 space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.name}
                className="flex items-center space-x-3 w-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-fast"
                onClick={() => handleNavigation(item?.href)}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </button>
            ))}
            
            <div className="border-t border-border my-2"></div>
            
            {moreMenuItems?.map((item) => (
              <button
                key={item?.name}
                className="flex items-center space-x-3 w-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-fast"
                onClick={() => handleNavigation(item?.href)}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Performance Indicator */}
      <div className="absolute bottom-0 right-6 transform translate-y-full">
        <div className="bg-success/10 text-success text-xs px-2 py-1 rounded-b-md border-x border-b border-success/20">
          <div className="flex items-center space-x-1">
            <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></div>
            <span className="font-mono">Response: &lt;200ms</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;