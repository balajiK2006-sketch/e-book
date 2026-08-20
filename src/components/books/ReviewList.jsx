import React, { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp, MessageSquarePlus, Send } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../../data/initialBooks';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export const ReviewList = ({ book }) => {
  const { addToast } = useToast();
  const { currentUser } = useAuth();

  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [helpfulLiked, setHelpfulLiked] = useState({});

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      addToast('Please fill in both a title and review comment.', 'error');
      return;
    }

    const newRev = {
      id: 'rev-' + Date.now(),
      author: currentUser?.name || 'Verified Reader',
      rating,
      date: 'Just now',
      verified: true,
      title: reviewTitle,
      content: reviewComment,
      helpfulCount: 0
    };

    setReviews(prev => [newRev, ...prev]);
    addToast('Thank you! Your verified review has been published.', 'success');
    setReviewTitle('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  const handleHelpful = (id) => {
    if (helpfulLiked[id]) return;
    setReviews(prev => prev.map(r => r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r));
    setHelpfulLiked(prev => ({ ...prev, [id]: true }));
    addToast('Marked as helpful.', 'info');
  };

  return (
    <div className="space-y-8 text-left">
      {/* Review Summary Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
        
        {/* Score */}
        <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700/80">
          <span className="text-5xl font-extrabold text-slate-900 dark:text-white font-mono">
            {book.rating.toFixed(1)}
          </span>
          <div className="flex items-center text-amber-400 my-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(book.rating) ? 'fill-current' : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Based on {book.reviewCount.toLocaleString()} global verified ratings
          </p>
        </div>

        {/* Breakdown Bars */}
        <div className="md:col-span-8 flex flex-col justify-center space-y-2">
          {[
            { stars: '5 Star', pct: 85 },
            { stars: '4 Star', pct: 10 },
            { stars: '3 Star', pct: 3 },
            { stars: '2 Star', pct: 1 },
            { stars: '1 Star', pct: 1 }
          ].map(bar => (
            <div key={bar.stars} className="flex items-center gap-3 text-xs">
              <span className="w-12 text-slate-600 dark:text-slate-400 font-medium">{bar.stars}</span>
              <div className="flex-1 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full" 
                  style={{ width: `${bar.pct}%` }} 
                />
              </div>
              <span className="w-8 text-right font-mono text-slate-400 font-medium">{bar.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Button */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Customer Reviews ({reviews.length})
        </h3>
        <button
          onClick={() => setShowReviewForm(prev => !prev)}
          className="flex items-center gap-2 px-4 py-2 bg-navy-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-navy-950 text-xs font-bold rounded-xl shadow transition-all"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{showReviewForm ? 'Cancel Review' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <form onSubmit={handleSubmitReview} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-amber-500/40 shadow-xl space-y-4 animate-slide-down">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Share Your Thoughts on "{book.title}"
          </h4>

          {/* Star selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Overall Rating
            </label>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Star className={`w-6 h-6 ${s <= rating ? 'fill-current' : 'text-slate-300 dark:text-slate-700'}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Review Headline
            </label>
            <input
              type="text"
              placeholder="e.g. Unforgettable read, incredible pacing!"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Detailed Review
            </label>
            <textarea
              rows={4}
              placeholder="What did you like or dislike? What will other readers learn from this book?"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-navy-950 text-xs font-bold rounded-xl flex items-center gap-2 shadow"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Review</span>
          </button>
        </form>
      )}

      {/* Reviews Feed */}
      <div className="space-y-4">
        {reviews.map(rev => (
          <div 
            key={rev.id} 
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs text-amber-600 dark:text-amber-400">
                  {rev.author.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {rev.author}
                  </h4>
                  {rev.verified && (
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Purchase
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[11px] text-slate-400">
                {rev.date}
              </span>
            </div>

            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < rev.rating ? 'fill-current' : 'text-slate-300 dark:text-slate-700'
                  }`}
                />
              ))}
            </div>

            <h5 className="text-sm font-bold text-slate-900 dark:text-white">
              {rev.title}
            </h5>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {rev.content}
            </p>

            <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-400">
              <span>Was this review helpful?</span>
              <button
                onClick={() => handleHelpful(rev.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs transition-colors ${
                  helpfulLiked[rev.id]
                    ? 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:border-amber-800'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
                <span>Helpful ({rev.helpfulCount})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
