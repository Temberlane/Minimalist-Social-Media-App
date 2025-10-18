import { useState } from 'react';
import { Send, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface Comment {
  id: string;
  author: string;
  authorAvatar?: string;
  text: string;
  replies?: Comment[];
}

interface PostProps {
  id: string;
  type: 'image' | 'text' | 'video';
  content: string; // URL for image/video, text content for text posts
  author: string;
  authorAvatar: string;
  initialComments: Comment[];
  onDirectMessage: (author: string) => void;
}

// User profile pictures mapping
const userAvatars: Record<string, string> = {
  'Sarah Chen': 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDcyNTM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
  'Alex Rivera': 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA2OTUwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'Jordan Kim': 'https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDY0NjI3MXww&ixlib=rb-4.1.0&q=80&w=1080',
  'Morgan Lee': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwNjY4MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'Taylor Park': 'https://images.unsplash.com/photo-1635768229592-8c2532d33cb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBzbWlsaW5nfGVufDF8fHx8MTc2MDYzOTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
};

export function Post({ type, content, author, authorAvatar, initialComments, onDirectMessage }: PostProps) {
  const [comments, setComments] = useState<Comment[]>(
    initialComments.map(c => ({
      ...c,
      authorAvatar: userAvatars[c.author],
      replies: []
    }))
  );
  const [newComment, setNewComment] = useState('');
  const [expandedThread, setExpandedThread] = useState<string | null>(null);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          id: Date.now().toString(),
          author: 'You',
          text: newComment.trim(),
          replies: [],
        },
      ]);
      setNewComment('');
    }
  };

  const handleAddReply = (commentId: string) => {
    const replyText = replyInputs[commentId]?.trim();
    if (!replyText) return;

    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        const newReply: Comment = {
          id: Date.now().toString(),
          author: 'You',
          text: replyText,
        };
        return {
          ...comment,
          replies: [...(comment.replies || []), newReply]
        };
      }
      return comment;
    }));

    setReplyInputs({ ...replyInputs, [commentId]: '' });
  };

  const toggleThread = (commentId: string) => {
    setExpandedThread(expandedThread === commentId ? null : commentId);
  };

  const getTotalMessages = (comment: Comment): number => {
    return 1 + (comment.replies?.length || 0);
  };

  return (
    <div className="border-b border-black/10 pb-8 mb-8">
      {/* Author Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center overflow-hidden">
            {authorAvatar.startsWith('http') ? (
              <ImageWithFallback
                src={authorAvatar}
                alt={author}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-black/60">{author[0]}</span>
            )}
          </div>
          <span className="text-black">{author}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDirectMessage(author)}
          className="gap-2 border-black/20 hover:bg-black/5"
        >
          <Send className="w-4 h-4" />
          Message
        </Button>
      </div>

      {/* Post Content */}
      {type === 'image' && (
        <div className="mb-6 rounded-lg overflow-hidden bg-black/5">
          <ImageWithFallback
            src={content}
            alt={`Post by ${author}`}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {type === 'text' && (
        <div className="mb-6 px-4 py-6 rounded-lg border border-black/10">
          <p className="text-black whitespace-pre-wrap">{content}</p>
        </div>
      )}

      {type === 'video' && (
        <div className="mb-6 rounded-lg overflow-hidden bg-black">
          <video
            src={content}
            controls
            className="w-full h-auto"
            preload="metadata"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {/* Comments Section - Always Visible */}
      <div className="space-y-4">
        {/* Existing Comments */}
        {comments.map((comment) => {
          const totalMessages = getTotalMessages(comment);
          const hasThread = totalMessages > 2;
          const isExpanded = expandedThread === comment.id;

          return (
            <motion.div 
              key={comment.id}
              layout
              className={isExpanded ? 'fixed inset-0 bg-white z-50 overflow-y-auto' : ''}
            >
              <motion.div layout>
                <Card className={`${isExpanded ? 'min-h-screen p-6' : 'p-4 border-black/10'}`}>
                  <motion.div layout>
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
                        className="pb-4 flex justify-center"
                      >
                        <Button
                          variant="ghost"
                          onClick={() => toggleThread(comment.id)}
                          className="hover:bg-black/5 text-black/60"
                        >
                          <ChevronUp className="mr-2 w-4 h-4" />
                          View less
                        </Button>
                      </motion.div>
                    )}

                    {/* Original Comment */}
                    <motion.div layout className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {comment.authorAvatar ? (
                          <ImageWithFallback
                            src={comment.authorAvatar}
                            alt={comment.author}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs text-black/60">{comment.author[0]}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-black">{comment.author}</span>
                        </div>
                        <p className="text-black/80 mb-2">{comment.text}</p>
                        
                        {!isExpanded && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleThread(comment.id)}
                            className="text-xs text-black/60 hover:bg-black/5 h-auto py-1 px-2 -ml-2"
                          >
                            <MessageCircle className="w-3 h-3 mr-1" />
                            Reply
                          </Button>
                        )}
                      </div>
                    </motion.div>

                    {/* Replies */}
                    {(isExpanded || comment.replies && comment.replies.length > 0) && (
                      <motion.div layout className="ml-11 mt-3 space-y-3">
                        {comment.replies?.map((reply, index) => (
                          <motion.div
                            key={reply.id}
                            layout
                            initial={isExpanded ? { opacity: 0, y: 20 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: isExpanded ? index * 0.05 : 0 }}
                            className="flex gap-3"
                          >
                            <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
                              <span className="text-xs text-black/60">{reply.author[0]}</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-black">{reply.author}</span>
                              </div>
                              <p className="text-black/80">{reply.text}</p>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}

                    {/* View More Button - Only when collapsed and has thread */}
                    {!isExpanded && hasThread && (
                      <motion.div layout className="mt-3 ml-11">
                        <Button
                          variant="ghost"
                          onClick={() => toggleThread(comment.id)}
                          className="w-full hover:bg-black/5 text-black/60"
                        >
                          View conversation ({totalMessages} messages)
                          <ChevronDown className="ml-2 w-4 h-4" />
                        </Button>
                      </motion.div>
                    )}

                    {/* Reply Input - Always visible when expanded */}
                    {isExpanded && (
                      <motion.div layout className="ml-11 mt-4 pt-4 border-t border-black/10">
                        <div className="flex gap-2">
                          <Input
                            placeholder=""
                            value={replyInputs[comment.id] || ''}
                            onChange={(e) => setReplyInputs({ 
                              ...replyInputs, 
                              [comment.id]: e.target.value 
                            })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleAddReply(comment.id);
                              }
                            }}
                            className="flex-1 border-black/10 focus:border-black/30"
                          />
                          <Button
                            onClick={() => handleAddReply(comment.id)}
                            className="bg-black hover:bg-black/90 text-white flex-shrink-0"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                </Card>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Add Comment */}
        <div className="flex gap-3 pt-4">
          <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
            <span className="text-xs text-black/60">Y</span>
          </div>
          <div className="flex-1 space-y-2">
            <Textarea
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px] resize-none border-black/10 focus:border-black/30"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAddComment();
                }
              }}
            />
            <Button
              onClick={handleAddComment}
              size="sm"
              className="bg-black hover:bg-black/90 text-white"
            >
              Post Comment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
