import { useState } from 'react';
import { Image, Type, Video, X } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface CreatePostDialogProps {
  open: boolean;
  onClose: () => void;
  onCreatePost: (type: 'image' | 'text' | 'video', content: string) => void;
}

export function CreatePostDialog({ open, onClose, onCreatePost }: CreatePostDialogProps) {
  const [selectedType, setSelectedType] = useState<'image' | 'text' | 'video' | null>(null);
  const [content, setContent] = useState('');

  const handleCreate = () => {
    if (selectedType && content.trim()) {
      onCreatePost(selectedType, content);
      setContent('');
      setSelectedType(null);
      onClose();
    }
  };

  const handleClose = () => {
    setContent('');
    setSelectedType(null);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] bg-white border-black/10">
        <DialogHeader>
          <DialogTitle>Create Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Post Type Selection */}
          {!selectedType ? (
            <div className="space-y-3">
              <p className="text-sm text-black/60 mb-4">Choose post type</p>
              
              <button
                onClick={() => setSelectedType('image')}
                className="w-full p-6 border border-black/10 rounded-lg hover:bg-black/5 transition-colors flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-black/5 flex items-center justify-center">
                  <Image className="w-6 h-6 text-black" />
                </div>
                <div className="text-left">
                  <div className="text-black mb-1">Photo</div>
                  <p className="text-sm text-black/60">Share an image</p>
                </div>
              </button>

              <button
                onClick={() => setSelectedType('text')}
                className="w-full p-6 border border-black/10 rounded-lg hover:bg-black/5 transition-colors flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-black/5 flex items-center justify-center">
                  <Type className="w-6 h-6 text-black" />
                </div>
                <div className="text-left">
                  <div className="text-black mb-1">Text</div>
                  <p className="text-sm text-black/60">Share your thoughts</p>
                </div>
              </button>

              <button
                onClick={() => setSelectedType('video')}
                className="w-full p-6 border border-black/10 rounded-lg hover:bg-black/5 transition-colors flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-black/5 flex items-center justify-center">
                  <Video className="w-6 h-6 text-black" />
                </div>
                <div className="text-left">
                  <div className="text-black mb-1">Video</div>
                  <p className="text-sm text-black/60">Share a video</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Back button */}
              <button
                onClick={() => {
                  setSelectedType(null);
                  setContent('');
                }}
                className="text-sm text-black/60 hover:text-black flex items-center gap-2"
              >
                ← Back to post types
              </button>

              {/* Content Input */}
              {selectedType === 'text' && (
                <div>
                  <label className="text-sm text-black/60 mb-2 block">Your message</label>
                  <Textarea
                    placeholder="Write something..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[200px] resize-none border-black/10 focus:border-black/30"
                  />
                </div>
              )}

              {selectedType === 'image' && (
                <div>
                  <label className="text-sm text-black/60 mb-2 block">Image URL</label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="border-black/10 focus:border-black/30"
                  />
                  <p className="text-xs text-black/40 mt-2">Paste a direct link to an image</p>
                </div>
              )}

              {selectedType === 'video' && (
                <div>
                  <label className="text-sm text-black/60 mb-2 block">Video URL</label>
                  <Input
                    placeholder="https://example.com/video.mp4"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="border-black/10 focus:border-black/30"
                  />
                  <p className="text-xs text-black/40 mt-2">Paste a direct link to a video file</p>
                </div>
              )}

              {/* Create Button */}
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="border-black/20 hover:bg-black/5"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreate}
                  disabled={!content.trim()}
                  className="bg-black hover:bg-black/90 text-white disabled:opacity-50"
                >
                  Create Post
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
