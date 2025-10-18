import { useState, useEffect } from 'react';
import { ArrowLeft, Send, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Message {
  id: string;
  sender: string;
  text: string;
  isYou: boolean;
}

interface Conversation {
  id: string;
  person: string;
  profilePicture: string;
  lastMessage: string;
  messages: Message[];
}

interface MessagingViewProps {
  onClose: () => void;
  initialConversation?: string;
}

export function MessagingView({ onClose, initialConversation }: MessagingViewProps) {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      person: 'Sarah Chen',
      profilePicture: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDcyNTM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      lastMessage: 'Thanks for sharing that!',
      messages: [
        { id: '1', sender: 'Sarah Chen', text: 'Love your recent post!', isYou: false },
        { id: '2', sender: 'You', text: 'Thank you! Glad you enjoyed it.', isYou: true },
        { id: '3', sender: 'Sarah Chen', text: 'Thanks for sharing that!', isYou: false },
      ],
    },
    {
      id: '2',
      person: 'Alex Rivera',
      profilePicture: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA2OTUwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      lastMessage: "That's amazing work",
      messages: [
        { id: '1', sender: 'Alex Rivera', text: "That's amazing work", isYou: false },
      ],
    },
    {
      id: '3',
      person: 'Jordan Kim',
      profilePicture: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDY0NjI3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      lastMessage: 'See you tomorrow!',
      messages: [
        { id: '1', sender: 'You', text: 'Are you free this week?', isYou: true },
        { id: '2', sender: 'Jordan Kim', text: 'Yes! How about Tuesday?', isYou: false },
        { id: '3', sender: 'You', text: 'Perfect! See you then.', isYou: true },
        { id: '4', sender: 'Jordan Kim', text: 'See you tomorrow!', isYou: false },
      ],
    },
  ]);

  const [fullscreenConversation, setFullscreenConversation] = useState<string | null>(
    initialConversation || null
  );
  const [messageInputs, setMessageInputs] = useState<Record<string, string>>({});
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const toggleConversation = (conversationId: string) => {
    setFullscreenConversation(conversationId);
  };

  const closeFullscreen = () => {
    setFullscreenConversation(null);
  };

  const handleSendMessage = (conversationId: string) => {
    const messageText = messageInputs[conversationId]?.trim();
    if (!messageText) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'You',
      text: messageText,
      isYou: true,
    };

    setConversations(conversations.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessage: messageText,
        };
      }
      return conv;
    }));

    setMessageInputs({ ...messageInputs, [conversationId]: '' });
  };

  const getPreviewMessages = (messages: Message[], count: number = 3) => {
    return messages.slice(-count);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-black/10 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="text-black">{formatTime(currentTime)}</div>
            <div className="text-sm text-black/60">{formatDate(currentTime)}</div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {/* TODO: New message dialog */}}
              className="hover:bg-black/5"
            >
              <Plus className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="hover:bg-black/5"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Conversations */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {conversations.map((conv, index) => {
            const isExpanded = fullscreenConversation === conv.id;
            const messagesToShow = isExpanded 
              ? conv.messages 
              : getPreviewMessages(conv.messages);
            const hasMore = conv.messages.length > 3;

            return (
              <motion.div
                key={conv.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: fullscreenConversation ? 0 : index * 0.1,
                  layout: { type: "spring", stiffness: 300, damping: 30 }
                }}
              >
                <Card className={`border-black/10 transition-all ${isExpanded ? 'fixed inset-0 rounded-none border-0 z-50' : 'p-4 md:p-6'}`}>
                  <motion.div layout className={isExpanded ? 'flex flex-col h-full' : ''}>
                    {/* View Less Button - Only in fullscreen */}
                    {isExpanded && (
                      <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ 
                          type: "spring",
                          stiffness: 260,
                          damping: 20,
                          delay: 0.2
                        }}
                        className="p-4 flex justify-center"
                      >
                        <Button
                          variant="ghost"
                          onClick={closeFullscreen}
                          className="hover:bg-black/5 text-black/60"
                        >
                          <ChevronUp className="mr-2 w-4 h-4" />
                          View less
                        </Button>
                      </motion.div>
                    )}

                    {/* Person Header */}
                    <motion.div layout className={`flex items-center gap-3 mb-4 ${isExpanded ? 'px-4 md:px-6' : ''}`}>
                      <motion.div layout className="relative w-10 h-10 rounded-full overflow-hidden bg-black/10 flex-shrink-0">
                        <ImageWithFallback
                          src={conv.profilePicture}
                          alt={conv.person}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      <motion.div layout className="flex-1">
                        <div className="text-black">{conv.person}</div>
                      </motion.div>
                    </motion.div>

                    {/* Messages */}
                    <motion.div 
                      layout
                      className={`space-y-3 mb-4 ${isExpanded ? 'flex-1 overflow-y-auto px-4 md:px-6' : ''}`}
                    >
                      {messagesToShow.map((message, msgIndex) => (
                        <motion.div
                          key={message.id}
                          layout
                          initial={isExpanded ? { opacity: 0, y: 20 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: isExpanded ? msgIndex * 0.05 : 0 }}
                          className={`flex gap-3 ${message.isYou ? 'flex-row-reverse' : ''}`}
                        >
                          <div className="w-8 h-8 rounded-full overflow-hidden bg-black/10 flex items-center justify-center flex-shrink-0">
                            {message.isYou ? (
                              <span className="text-xs text-black/60">Y</span>
                            ) : (
                              <ImageWithFallback
                                src={conv.profilePicture}
                                alt={message.sender}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div
                            className={`px-4 py-2 rounded-lg max-w-[75%] md:max-w-md break-words ${
                              message.isYou
                                ? 'bg-black text-white'
                                : 'bg-black/5 text-black'
                            }`}
                          >
                            {message.text}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* View More Button - Only when collapsed and has more messages */}
                    {!isExpanded && hasMore && (
                      <motion.div
                        layout
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant="ghost"
                          onClick={() => toggleConversation(conv.id)}
                          className="w-full hover:bg-black/5 mb-4 text-black/60"
                        >
                          View more
                          <ChevronDown className="ml-2 w-4 h-4" />
                        </Button>
                      </motion.div>
                    )}

                    {/* Message Input */}
                    <motion.div 
                      layout
                      className={`flex gap-2 md:gap-3 mt-4 pt-4 border-t border-black/10 ${isExpanded ? 'px-4 md:px-6 pb-4 md:pb-6' : ''}`}
                    >
                      <Input
                        placeholder={isExpanded ? '' : 'Type a message...'}
                        value={messageInputs[conv.id] || ''}
                        onChange={(e) => setMessageInputs({ 
                          ...messageInputs, 
                          [conv.id]: e.target.value 
                        })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage(conv.id);
                          }
                        }}
                        className="flex-1 border-black/10 focus:border-black/30"
                      />
                      <Button
                        onClick={() => handleSendMessage(conv.id)}
                        className="bg-black hover:bg-black/90 text-white flex-shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </motion.div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}