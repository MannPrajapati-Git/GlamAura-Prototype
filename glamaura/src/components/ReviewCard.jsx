// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   const reactionsList = [
//     { emoji: '❤️', name: 'Love' },
//     { emoji: '😂', name: 'Funny' },
//     { emoji: '😮', name: 'Surprised' },
//     { emoji: '😍', name: 'Adore' },
//     { emoji: '🔥', name: 'Hot' },
//   ];

//   // Load from localStorage
//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   // Save to localStorage
//   useEffect(() => {
//     localStorage.setItem('glamAuraReviews', JSON.stringify(reviews));
//   }, [reviews]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name || !comment || rating === 0) return alert('Fill all fields');

//     const newReview = {
//       id: Date.now(),
//       name,
//       comment,
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false,
//       reactions: reactionsList.map(r => ({ ...r, count: 0, userReacted: false }))
//     };

//     setReviews([newReview, ...reviews]);
//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleReaction = (id, index) => {
//     setReviews(prev =>
//       prev.map(r => {
//         if (r.id === id) {
//           const updated = { ...r };
//           const react = updated.reactions[index];
//           react.userReacted = !react.userReacted;
//           react.count += react.userReacted ? 1 : -1;
//           return updated;
//         }
//         return r;
//       })
//     );
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev =>
//       prev.map(r => {
//         if (r.id === id) {
//           const updated = { ...r };
//           if (type === 'like') {
//             updated.userLiked = !updated.userLiked;
//             updated.likes += updated.userLiked ? 1 : -1;
//             if (updated.userDisliked) {
//               updated.userDisliked = false;
//               updated.dislikes--;
//             }
//           } else {
//             updated.userDisliked = !updated.userDisliked;
//             updated.dislikes += updated.userDisliked ? 1 : -1;
//             if (updated.userLiked) {
//               updated.userLiked = false;
//               updated.likes--;
//             }
//           }
//           return updated;
//         }
//         return r;
//       })
//     );
//   };

//   return (
//     <div className="container mx-auto p-5 text-white">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
//         {/* Left: Description */}
//         <div>
//           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         {/* Right: Form */}
//         <div>
//           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">{['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1]}</span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* Reviews Section */}
//       <div className="mt-14">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl md:text-3xl font-semibold gold-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div key={r.id} className="review-card rounded-xl p-6" data-id={r.id}>
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3 mb-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     {r.reactions.map((reaction, index) => (
//                       <button
//                         key={index}
//                         onClick={() => toggleReaction(r.id, index)}
//                         className={`reaction-btn px-3 py-1 rounded-full border ${reaction.userReacted ? 'active' : ''}`}
//                       >
//                         <span>{reaction.emoji}</span>
//                         {reaction.count > 0 && <span className="ml-1 text-sm">{reaction.count}</span>}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;



// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   const reactionsList = [
//     { emoji: '❤️', name: 'Love' },
//     { emoji: '😂', name: 'Funny' },
//     { emoji: '😮', name: 'Surprised' },
//     { emoji: '😍', name: 'Adore' },
//     { emoji: '🔥', name: 'Hot' },
//   ];

//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem('glamAuraReviews', JSON.stringify(reviews));
//   }, [reviews]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name || !comment || rating === 0) return alert('Fill all fields');

//     const newReview = {
//       id: Date.now(),
//       name,
//       comment,
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false,
//       reactions: reactionsList.map(r => ({ ...r, count: 0, userReacted: false }))
//     };

//     setReviews([newReview, ...reviews]);
//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleReaction = (id, index) => {
//     setReviews(prev =>
//       prev.map(r => {
//         if (r.id === id) {
//           const updated = { ...r };
//           const react = updated.reactions[index];
//           react.userReacted = !react.userReacted;
//           react.count += react.userReacted ? 1 : -1;
//           return updated;
//         }
//         return r;
//       })
//     );
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev =>
//       prev.map(r => {
//         if (r.id === id) {
//           const updated = { ...r };
//           if (type === 'like') {
//             updated.userLiked = !updated.userLiked;
//             updated.likes += updated.userLiked ? 1 : -1;
//             if (updated.userDisliked) {
//               updated.userDisliked = false;
//               updated.dislikes--;
//             }
//           } else {
//             updated.userDisliked = !updated.userDisliked;
//             updated.dislikes += updated.userDisliked ? 1 : -1;
//             if (updated.userLiked) {
//               updated.userLiked = false;
//               updated.likes--;
//             }
//           }
//           return updated;
//         }
//         return r;
//       })
//     );
//   };

//   return (
//     <div className="container mx-auto p-5 text-white">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
//         <div>
//           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         <div>
//           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">{['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1]}</span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="mt-14">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl md:text-3xl font-semibold gold-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div key={r.id} className="review-card rounded-xl p-6" data-id={r.id}>
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3 mb-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     {r.reactions.map((reaction, index) => (
//                       <button
//                         key={index}
//                         onClick={() => toggleReaction(r.id, index)}
//                         className={`reaction-btn px-3 py-1 rounded-full border ${reaction.userReacted ? 'active glow' : ''}`}
//                       >
//                         <span>{reaction.emoji}</span>
//                         {reaction.count > 0 && <span className="ml-1 text-sm">{reaction.count}</span>}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;


// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   const reactionsList = [
//     { emoji: '❤️', name: 'Love' },
//     { emoji: '😂', name: 'Funny' },
//     { emoji: '😮', name: 'Surprised' },
//     { emoji: '😍', name: 'Adore' },
//     { emoji: '🔥', name: 'Hot' },
//   ];

//   // Load reviews from localStorage on mount
//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !comment.trim() || rating === 0) {
//       return alert('Please fill all fields');
//     }

//     const newReview = {
//       id: Date.now(),
//       name: name.trim(),
//       comment: comment.trim(),
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false,
//       reactions: reactionsList.map(r => ({ ...r, count: 0, userReacted: false }))
//     };

//     setReviews(prev => {
//       const updated = [newReview, ...prev];
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });

//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleReaction = (id, index) => {
//     setReviews(prev => {
//       const updated = prev.map(r => {
//         if (r.id === id) {
//           const newR = { ...r };
//           const react = newR.reactions[index];
//           react.userReacted = !react.userReacted;
//           react.count += react.userReacted ? 1 : -1;
//           return newR;
//         }
//         return r;
//       });
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev => {
//       const updated = prev.map(r => {
//         if (r.id === id) {
//           const newR = { ...r };
//           if (type === 'like') {
//             newR.userLiked = !newR.userLiked;
//             newR.likes += newR.userLiked ? 1 : -1;
//             if (newR.userDisliked) {
//               newR.userDisliked = false;
//               newR.dislikes--;
//             }
//           } else {
//             newR.userDisliked = !newR.userDisliked;
//             newR.dislikes += newR.userDisliked ? 1 : -1;
//             if (newR.userLiked) {
//               newR.userLiked = false;
//               newR.likes--;
//             }
//           }
//           return newR;
//         }
//         return r;
//       });
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <div className="container mx-auto p-5 text-white">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
//         <div>
//           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         <div>
//           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">
//                   {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] || ''}
//                 </span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="mt-14">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl md:text-3xl font-semibold gold-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div key={r.id} className="review-card rounded-xl p-6" data-id={r.id}>
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3 mb-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     {r.reactions.map((reaction, index) => (
//                       <button
//                         key={index}
//                         onClick={() => toggleReaction(r.id, index)}
//                         className={`reaction-btn px-3 py-1 rounded-full border ${reaction.userReacted ? 'active glow' : ''}`}
//                       >
//                         <span>{reaction.emoji}</span>
//                         {reaction.count > 0 && <span className="ml-1 text-sm">{reaction.count}</span>}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;



// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !comment.trim() || rating === 0) {
//       return alert('Please fill all fields');
//     }

//     const newReview = {
//       id: Date.now(),
//       name: name.trim(),
//       comment: comment.trim(),
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false
//     };

//     setReviews(prev => {
//       const updated = [newReview, ...prev];
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });

//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev => {
//       const updated = prev.map(r => {
//         if (r.id === id) {
//           const newR = { ...r };
//           if (type === 'like') {
//             newR.userLiked = !newR.userLiked;
//             newR.likes += newR.userLiked ? 1 : -1;
//             if (newR.userDisliked) {
//               newR.userDisliked = false;
//               newR.dislikes--;
//             }
//           } else {
//             newR.userDisliked = !newR.userDisliked;
//             newR.dislikes += newR.userDisliked ? 1 : -1;
//             if (newR.userLiked) {
//               newR.userLiked = false;
//               newR.likes--;
//             }
//           }
//           return newR;
//         }
//         return r;
//       });
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <div className="container mx-auto p-5 text-white">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
//         <div>
//           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         <div>
//           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">
//                   {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] || ''}
//                 </span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="mt-14">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl md:text-3xl font-semibold gold-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div key={r.id} className="review-card rounded-xl p-6" data-id={r.id}>
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;



// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !comment.trim() || rating === 0) {
//       return alert('Please fill all fields');
//     }

//     const newReview = {
//       id: Date.now(),
//       name: name.trim(),
//       comment: comment.trim(),
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false
//     };

//     setReviews(prev => {
//       const updated = [newReview, ...prev];
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });

//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev => {
//       const updated = prev.map(r => {
//         if (r.id === id) {
//           const newR = { ...r };
//           if (type === 'like') {
//             newR.userLiked = !newR.userLiked;
//             newR.likes += newR.userLiked ? 1 : -1;
//             if (newR.userDisliked) {
//               newR.userDisliked = false;
//               newR.dislikes--;
//             }
//           } else {
//             newR.userDisliked = !newR.userDisliked;
//             newR.dislikes += newR.userDisliked ? 1 : -1;
//             if (newR.userLiked) {
//               newR.userLiked = false;
//               newR.likes--;
//             }
//           }
//           return newR;
//         }
//         return r;
//       });
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <div className="container mx-auto p-5 text-white animate-fade-in">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6 animate-slide-up">
//         <div>
//           <h2 className="text-4xl font-bold gold-gradient-text mb-4 animate-fade-in-slow">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         <div>
//           <h2 className="text-3xl font-semibold mb-6 text-white animate-fade-in-slow">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">
//                   {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] || ''}
//                 </span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="mt-14 animate-fade-in-slow">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-3xl font-semibold gold-gradient-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r, index) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div key={r.id} className="review-card rounded-xl p-6 animate-slide-fade" style={{ animationDelay: `${index * 0.1}s` }}>
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;





// review card with local storage 


// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');

//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !comment.trim() || rating === 0) {
//       return alert('Please fill all fields');
//     }

//     const newReview = {
//       id: Date.now(),
//       name: name.trim(),
//       comment: comment.trim(),
//       rating,
//       timestamp: new Date().toISOString(),
//       likes: 0,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false
//     };

//     setReviews(prev => {
//       const updated = [newReview, ...prev];
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });

//     setName('');
//     setComment('');
//     setRating(0);
//   };

//   const handleReset = () => {
//     if (window.confirm('Reset all reviews?')) {
//       setReviews([]);
//       localStorage.removeItem('glamAuraReviews');
//     }
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev => {
//       const updated = prev.map(r => {
//         if (r.id === id) {
//           const newR = { ...r };
//           if (type === 'like') {
//             newR.userLiked = !newR.userLiked;
//             newR.likes += newR.userLiked ? 1 : -1;
//             if (newR.userDisliked) {
//               newR.userDisliked = false;
//               newR.dislikes--;
//             }
//           } else {
//             newR.userDisliked = !newR.userDisliked;
//             newR.dislikes += newR.userDisliked ? 1 : -1;
//             if (newR.userLiked) {
//               newR.userLiked = false;
//               newR.likes--;
//             }
//           }
//           return newR;
//         }
//         return r;
//       });
//       localStorage.setItem('glamAuraReviews', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <div className="container mx-auto p-5 text-white">
//       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
//         {/* Left: Title and Description */}
//         <div className="animate-slide-up">
//           <h2 className="text-4xl font-bold gold-gradient-text mb-4">GlamAura Reviews</h2>
//           <p className="text-gray-400 text-lg">
//             Share your experience with GlamAura. Help others glow with your feedback.
//           </p>
//         </div>

//         {/* Right: Form with Slide-Left */}
//         {/* <div className="animate-slide-left"> */}
//         <div className="animate-slide-left form-container">

//           <h2 className="text-3xl font-semibold mb-6 text-white">Share Your Experience</h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Enter your name"
//               />
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Rating</label>
//               <div className="flex space-x-2 items-center">
//                 {[1, 2, 3, 4, 5].map(i => (
//                   <i
//                     key={i}
//                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
//                     onClick={() => setRating(i)}
//                   ></i>
//                 ))}
//                 <span className="ml-2 text-sm text-gray-400">
//                   {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] || ''}
//                 </span>
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={e => setComment(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg text-white"
//                 placeholder="Share your thoughts..."
//               ></textarea>
//             </div>
//             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
//               Submit Review
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* Review Cards */}
//       <div className="mt-14">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-3xl font-semibold gold-gradient-text">Customer Reviews</h2>
//           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
//             Reset All Reviews
//           </button>
//         </div>

//         {reviews.length === 0 ? (
//           <div className="text-center text-gray-500 py-10">
//             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
//             <p className="text-lg">No reviews yet. Be the first!</p>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
//             {reviews.map((r, index) => {
//               const date = new Date(r.timestamp).toLocaleString();
//               return (
//                 <div
//                   key={r.id}
//                   className="review-card rounded-xl p-6 animate-slide-right"
//                   style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'both' }}
//                 >
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-lg font-semibold">{r.name}</h3>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-gray-300 mb-3">{r.comment}</p>
//                   <div className="text-xs text-gray-500 mb-3">{date}</div>

//                   <div className="flex items-center space-x-3">
//                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
//                     </button>
//                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
//                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;


// review card with fire base integration
import React, { useEffect, useState } from 'react';
import './ReviewCard.css';
import { database } from '../firebase';
import { ref, onValue, set, remove } from 'firebase/database';

const ReviewCard = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  // Fetch reviews from Firebase with serial numbers
  useEffect(() => {
    const reviewRef = ref(database, 'glamAuraReviews');
    onValue(reviewRef, (snapshot) => {
      const data = snapshot.val();
      const allReviews = data
        ? Object.entries(data).map(([id, value]) => ({ id, ...value }))
        : [];

      // Add serial number
      const numbered = allReviews
        .reverse()
        .map((review, index) => ({ ...review, serial: index + 1 }));

      setReviews(numbered);
    });
  }, []);

 const handleSubmit = (e) => {
  e.preventDefault();
  if (!name.trim() || !comment.trim() || rating === 0) {
    return alert('Please fill all fields');
  }

  const newReview = {
    name: name.trim(),
    comment: comment.trim(),
    rating,
    timestamp: new Date().toISOString(),
    likes: 0,
    dislikes: 0,
    userLiked: false,
    userDisliked: false,
  };

  // Step 1: Get current total number of reviews
  const reviewRef = ref(database, 'glamAuraReviews');
  onValue(reviewRef, (snapshot) => {
    const data = snapshot.val();
    const currentCount = data ? Object.keys(data).length : 0;
    const newId = currentCount + 1;

    // Step 2: Save review with ID = newId
    set(ref(database, `glamAuraReviews/${newId}`), newReview);

    // Step 3: Reset form fields
    setName('');
    setComment('');
    setRating(0);
  }, { onlyOnce: true }); // Only fetch once
};

  const handleReset = () => {
    if (window.confirm('Reset all reviews?')) {
      remove(ref(database, 'glamAuraReviews'));
    }
  };

  const toggleLikeDislike = (id, type) => {
    const updatedReview = reviews.find((r) => r.id === id);
    if (!updatedReview) return;

    const updated = { ...updatedReview };

    if (type === 'like') {
      updated.userLiked = !updated.userLiked;
      updated.likes += updated.userLiked ? 1 : -1;
      if (updated.userDisliked) {
        updated.userDisliked = false;
        updated.dislikes--;
      }
    } else {
      updated.userDisliked = !updated.userDisliked;
      updated.dislikes += updated.userDisliked ? 1 : -1;
      if (updated.userLiked) {
        updated.userLiked = false;
        updated.likes--;
      }
    }

    set(ref(database, `glamAuraReviews/${id}`), updated);
  };

  return (
    <div className="container mx-auto p-5 text-white">
      <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
        <div className="animate-slide-up">
          <h2 className="text-4xl font-bold gold-gradient-text mb-4">GlamAura Reviews</h2>
          <p className="text-gray-400 text-lg">
            Share your experience with GlamAura. Help others glow with your feedback.
          </p>
        </div>

        <div className="animate-slide-left form-container">
          <h2 className="text-3xl font-semibold mb-6 text-white">Share Your Experience</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Rating</label>
              <div className="flex space-x-2 items-center">
                {[1, 2, 3, 4, 5].map(i => (
                  <i
                    key={i}
                    className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
                    onClick={() => setRating(i)}
                  ></i>
                ))}
                <span className="ml-2 text-sm text-gray-400">
                  {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] || ''}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Your Review</label>
              <textarea
                rows="4"
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white"
                placeholder="Share your thoughts..."
              ></textarea>
            </div>
            <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
              Submit Review
            </button>
          </form>
        </div>
      </div>

      {/* Review Cards */}
      <div className="mt-14">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold gold-gradient-text">Customer Reviews</h2>
          <button
            onClick={handleReset}
            className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50"
          >
            Reset All Reviews
          </button>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
            <p className="text-lg">No reviews yet. Be the first!</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
            {reviews.map((r, index) => {
              const date = new Date(r.timestamp).toLocaleString();
              return (
                <div
                  key={r.id}
                  className="review-card rounded-xl p-6 animate-slide-right"
                  style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'both' }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">
                      #{r.serial}. {r.name}
                    </h3>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-300 mb-3">{r.comment}</p>
                  <div className="text-xs text-gray-500 mb-3">{date}</div>

                  <div className="flex items-center space-x-3">
                    <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
                      <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
                    </button>
                    <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
                      <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;
