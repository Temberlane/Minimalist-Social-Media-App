import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Header } from './components/Header';
import { Post } from './components/Post';
import { MessagingView } from './components/MessagingView';
import { CreatePostDialog } from './components/CreatePostDialog';
import { Button } from './components/ui/button';

interface PostData {
  id: string;
  type: 'image' | 'text' | 'video';
  content: string;
  author: string;
  authorAvatar: string;
  comments: Array<{
    id: string;
    author: string;
    text: string;
  }>;
}

export default function App() {
  const [showMessaging, setShowMessaging] = useState(false);
  const [messagingTarget, setMessagingTarget] = useState<string | undefined>();
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [posts, setPosts] = useState<PostData[]>([
    {
      id: '1',
      type: 'image',
      content: 'https://images.unsplash.com/photo-1549791084-5f78368b208b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MDQ3MTEyNHww&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Sarah Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDcyNTM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Alex Rivera',
          text: 'Beautiful composition. The light and shadow work perfectly together.',
        },
        {
          id: '2',
          author: 'Jordan Kim',
          text: 'This is stunning! Where was this taken?',
        },
      ],
    },
    {
      id: '2',
      type: 'text',
      content: 'In the quiet moments between thoughts, we find clarity. Minimalism isn\'t about having less—it\'s about making room for more of what matters.\n\nFocus. Create. Repeat.',
      author: 'Alex Rivera',
      authorAvatar: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA2OTUwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Morgan Lee',
          text: 'This really resonates with me. Thank you for sharing.',
        },
        {
          id: '2',
          author: 'Taylor Park',
          text: 'Beautifully said.',
        },
      ],
    },
    {
      id: '3',
      type: 'video',
      content: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      author: 'Jordan Kim',
      authorAvatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDY0NjI3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Sarah Chen',
          text: 'Love the motion and simplicity!',
        },
      ],
    },
    {
      id: '4',
      type: 'image',
      content: 'https://images.unsplash.com/photo-1624680799574-8ff5b3f7c20e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdoaXRlJTIwbmF0dXJlfGVufDF8fHx8MTc2MDU4Nzc4OHww&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Morgan Lee',
      authorAvatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwNjY4MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Alex Rivera',
          text: 'The contrast here is incredible.',
        },
      ],
    },
    {
      id: '5',
      type: 'text',
      content: 'Sometimes the most powerful statement is silence.\n\nLess noise. More signal.',
      author: 'Taylor Park',
      authorAvatar: 'https://images.unsplash.com/photo-1635768229592-8c2532d33cb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBzbWlsaW5nfGVufDF8fHx8MTc2MDYzOTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Jordan Kim',
          text: 'This speaks volumes through simplicity.',
        },
      ],
    },
    {
      id: '6',
      type: 'image',
      content: 'https://images.unsplash.com/photo-1705909773420-8d7af2a343f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MDU4MTQ1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Sarah Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDcyNTM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      comments: [
        {
          id: '1',
          author: 'Morgan Lee',
          text: 'So clean and inspiring.',
        },
      ],
    },
  ]);

  const handleDirectMessage = (author: string) => {
    setMessagingTarget(author);
    setShowMessaging(true);
  };

  const handleCreatePost = (type: 'image' | 'text' | 'video', content: string) => {
    const newPost: PostData = {
      id: Date.now().toString(),
      type,
      content,
      author: 'You',
      authorAvatar: 'Y',
      comments: [],
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onMessagingClick={() => setShowMessaging(true)} />

      {/* Main Feed */}
      <main className="pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-6">
          {posts.map((post) => (
            <Post
              key={post.id}
              id={post.id}
              type={post.type}
              content={post.content}
              author={post.author}
              authorAvatar={post.authorAvatar}
              initialComments={post.comments}
              onDirectMessage={handleDirectMessage}
            />
          ))}

          {/* Create Post Button */}
          <div className="flex justify-center pt-8 pb-4">
            <Button
              onClick={() => setShowCreatePost(true)}
              className="bg-black hover:bg-black/90 text-white gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Post
            </Button>
          </div>

          {/* End Message */}
          <div className="text-center pt-4 pb-8">
            <p className="text-black/40">And that's all for today! ✨</p>
          </div>
        </div>
      </main>

      {/* Messaging Overlay */}
      {showMessaging && (
        <MessagingView
          onClose={() => {
            setShowMessaging(false);
            setMessagingTarget(undefined);
          }}
          initialConversation={messagingTarget}
        />
      )}

      {/* Create Post Dialog */}
      <CreatePostDialog
        open={showCreatePost}
        onClose={() => setShowCreatePost(false)}
        onCreatePost={handleCreatePost}
      />
    </div>
  );
}