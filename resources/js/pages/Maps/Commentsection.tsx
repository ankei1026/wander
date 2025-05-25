import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface User {
  id: number;
  name: string;
  avatar?: string;
}

interface Comment {
  id: number;
  destination_name: string;
  content: string;
  created_at: string;
  user_id: number;
  user: User;
}

interface Props {
  destinationName: string;
  currentUserId?: number;
}

const Commentsection: React.FC<Props> = ({ destinationName, currentUserId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/comments/fetch/${encodeURIComponent(destinationName)}`);
      setComments(res.data.comments);
    } catch (e) {
      setError('Failed to load comments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (destinationName) fetchComments();
    // eslint-disable-next-line
  }, [destinationName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('/comments', {
        destination_name: destinationName,
        content,
      });
      setComments([res.data.comment, ...comments]);
      setContent('');
    } catch (e) {
      setError('Failed to post comment.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await axios.delete(`/comments/${id}`);
      setComments(comments.filter((c) => c.id !== id));
    } catch (e) {
      setError('Failed to delete comment.');
    }
  };

  return (
    <div className="bg-white rounded-lg mt-4 max-w-xl mx-auto">
      <h3 className="text-lg font-semibold mb-2">Comments</h3>
      {currentUserId ? (
        <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2">
          <textarea
            className="border rounded p-2 focus:outline-none focus:ring"
            rows={2}
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Write a comment..."
            disabled={loading}
          />
          <button
            type="submit"
            className="self-end bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={loading || !content.trim()}
          >
            Post
          </button>
        </form>
      ) : (
        <form className="mb-4 flex flex-col gap-2">
          <textarea
            className="border rounded p-2 focus:outline-none focus:ring bg-gray-100 text-gray-500"
            rows={2}
            value={''}
            placeholder="Login to add your Comment"
            disabled
          />
          <button
            type="button"
            className="self-end bg-blue-600 text-white px-4 py-1 rounded opacity-50 cursor-not-allowed"
            disabled
          >
            Post
          </button>
        </form>
      )}
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <div className="space-y-4">
        {loading && <div>Loading...</div>}
        {!loading && comments.length === 0 && <div className="text-gray-500">No comments yet.</div>}
        {comments.map((comment) => (
          <div key={comment.id} className="border-b pb-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={comment.user?.avatar} alt={comment.user?.name} />
                  <AvatarFallback>{(comment.user?.name || 'U').split(' ').map(n => n[0]).join('').toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{comment.user?.name || 'User'}</span>
              </div>
              <span className="text-xs text-gray-400">{new Date(comment.created_at).toLocaleString()}</span>
            </div>
            <div className="mt-1 text-gray-800 whitespace-pre-line">{comment.content}</div>
            {currentUserId === comment.user_id && (
              <button
                onClick={() => handleDelete(comment.id)}
                className="text-xs text-red-500 hover:underline mt-1"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Commentsection;
