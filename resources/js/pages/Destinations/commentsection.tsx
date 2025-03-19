import { type SharedData } from '@/types';
import { useForm, usePage } from '@inertiajs/react';

export default function CommentSection({ destinationName, comments }) {
    const { auth } = usePage().props;

    const commentForm = useForm({
        destination_name: destinationName,
        content: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        commentForm.post('/comments', {
            onSuccess: () => {
                commentForm.setData('content', '');
            },
        });
    };

    const handleDelete = (commentId) => {
        commentForm.delete(`/comments/${commentId}`, {
            onSuccess: () => {
                // Handle success (e.g., refresh comments)
            },
        });
    };

    // Sort comments by latest date
    const sortedComments = comments.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-GB', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Kolkata'
        }).format(date);
    };

    return (
        <div className="mt-6 mb-10">
            <h2 className="text-lg font-semibold">Comments</h2>

            {/* Comment Form */}
            <form onSubmit={handleSubmit} className="mt-4">
                <textarea
                    className="w-full rounded-md border p-2"
                    placeholder="Write a comment..."
                    value={commentForm.data.content}
                    onChange={(e) => commentForm.setData('content', e.target.value)}
                />
                {commentForm.errors.content && <p className="text-red-500">{commentForm.errors.content}</p>}
                <button type="submit" className="cursor-pointer w-full text-center mt-2 rounded-md bg-blue-500 px-4 py-2 text-white" disabled={commentForm.processing}>
                    {commentForm.processing ? 'Posting...' : 'Post Comment'}
                </button>
            </form>

            {/* Comments List */}
            <div className="mt-4 mb-10">
                {Array.isArray(sortedComments) && sortedComments.length > 0 ? (
                    sortedComments.map((comment) => (
                        <div key={comment.id} className="mb-4 flex items-start">
                            <img src={comment.user?.avatar || '/default-avatar.png'} alt="User Avatar" className="w-10 h-10 rounded-full mr-3" />
                            <div>
                                <p className="font-semibold">{comment.user?.name || 'Anonymous'}</p>
                                <p className='text-sm text-gray-400'>{formatDate(comment.created_at)}</p>
                                <p>{comment.content}</p>
                                {auth.user && auth.user.id === comment.user_id && (
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        className="mt-2 text-red-500 cursor-pointer"
                                    >
                                        Delete Comment
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">No comments yet.</p>
                )}
            </div>
        </div>
    );
}
