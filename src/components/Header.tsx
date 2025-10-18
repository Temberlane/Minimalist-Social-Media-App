import { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onMessagingClick: () => void;
}

export function Header({ onMessagingClick }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-black/10 z-40" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Time and Date - Center */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-black">{formatTime(currentTime)}</span>
          <span className="text-sm text-black/60">{formatDate(currentTime)}</span>
        </div>

        {/* Messaging Icon - Right */}
        <div className="ml-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMessagingClick}
            className="hover:bg-black/5"
          >
            <MessageSquare className="w-6 h-6 text-black" />
          </Button>
        </div>
      </div>
    </header>
  );
}