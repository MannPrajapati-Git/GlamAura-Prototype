// // ReviewBanner.jsx
// import React, { useEffect } from 'react';
// import './ReviewBanner.css';
// import { useNavigate } from 'react-router-dom';

// const ReviewBanner = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const banner = document.querySelector('.banner-container');
//     for (let i = 0; i < 5; i++) {
//       const element = document.createElement('div');
//       element.classList.add('decorative-element');
//       const size = Math.random() * 100 + 50;
//       element.style.width = `${size}px`;
//       element.style.height = `${size}px`;
//       element.style.left = `${Math.random() * 100}%`;
//       element.style.top = `${Math.random() * 100}%`;
//       element.style.opacity = `${Math.random() * 0.1}`;
//       element.style.animation = `float ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 5}s`;
//       banner.appendChild(element);
//     }

//     const styleSheet = document.createElement('style');
//     styleSheet.innerHTML = `
//       @keyframes float {
//         0%, 100% {
//           transform: translate(0, 0);
//         }
//         50% {
//           transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px);
//         }
//       }
//     `;
//     document.head.appendChild(styleSheet);
//   }, []);

//   return (
//     <div className="banner-container py-16 relative">
//       <div className="decorative-element" style={{ width: '300px', height: '300px', top: '10%', left: '5%' }}></div>
//       <div className="decorative-element" style={{ width: '200px', height: '200px', bottom: '20%', right: '10%' }}></div>
//       <div className="decorative-line" style={{ top: '30%' }}></div>
//       <div className="decorative-line" style={{ bottom: '40%' }}></div>
//       <div className="vertical-line" style={{ left: '20%', top: '10%' }}></div>
//       <div className="vertical-line" style={{ right: '30%', top: '20%' }}></div>

//       <div className="glass-card max-w-4xl w-full mx-auto p-8 md:p-12 relative z-10 text-center">
//         <div className="flex justify-center mb-6 space-x-2 fade-in" style={{ animationDelay: '0.1s' }}>
//           {Array(5).fill('★').map((star, index) => (
//             <span key={index} className="star-icon text-2xl">{star}</span>
//           ))}
//         </div>

//         <div className="mb-2 fade-in" style={{ animationDelay: '0.2s' }}>
//           <div className="inline-flex items-center">
//             <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold mr-3"></span>
//             <span className="text-sm uppercase tracking-widest text-gold">Testimonials</span>
//             <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold ml-3"></span>
//           </div>
//         </div>

//         <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 shimmer-effect fade-in" style={{ animationDelay: '0.3s' }}>
//           <span className="gold-text">What Our Users Say About Us</span>
//         </h1>

//         <p className="text-lg text-gray-300 mb-8 fade-in" style={{ animationDelay: '0.4s' }}>
//           Real Stories. Authentic Experiences. Trusted by Style Enthusiasts.
//         </p>

//         <div className="fade-in" style={{ animationDelay: '0.5s' }}>
//           <button
//             className="cta-button px-8 py-4 rounded-full text-black font-semibold text-lg flex items-center mx-auto"
//             onClick={() => navigate('/reviews')}
//           >
//             Read All Reviews
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-gradient-to-br from-transparent to-gold-dark opacity-5 blur-3xl"></div>
//       <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-gradient-to-br from-transparent to-gold opacity-5 blur-3xl"></div>
//     </div>
//   );
// };

// export default ReviewBanner;


// // ReviewBanner.jsx
// import React, { useEffect } from 'react';
// import './ReviewBanner.css';
// import { useNavigate } from 'react-router-dom';

// const ReviewBanner = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const banner = document.querySelector('.review-banner');
//     for (let i = 0; i < 5; i++) {
//       const element = document.createElement('div');
//       element.classList.add('review-decorative-element');
//       const size = Math.random() * 100 + 50;
//       element.style.width = `${size}px`;
//       element.style.height = `${size}px`;
//       element.style.left = `${Math.random() * 100}%`;
//       element.style.top = `${Math.random() * 100}%`;
//       element.style.opacity = `${Math.random() * 0.1}`;
//       element.style.animation = `review-float ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 5}s`;
//       banner.appendChild(element);
//     }

//     const styleSheet = document.createElement('style');
//     styleSheet.innerHTML = `
//       @keyframes review-float {
//         0%, 100% { transform: translate(0, 0); }
//         50% { transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px); }
//       }
//     `;
//     document.head.appendChild(styleSheet);
//   }, []);

//   return (
//     <div className="review-banner py-16 relative overflow-hidden">
//       {/* Static background effects */}
//       <div className="review-decorative-element" style={{ width: '300px', height: '300px', top: '10%', left: '5%' }}></div>
//       <div className="review-decorative-element" style={{ width: '200px', height: '200px', bottom: '20%', right: '10%' }}></div>
//       <div className="review-decorative-line" style={{ top: '30%' }}></div>
//       <div className="review-decorative-line" style={{ bottom: '40%' }}></div>
//       <div className="review-vertical-line" style={{ left: '20%', top: '10%' }}></div>
//       <div className="review-vertical-line" style={{ right: '30%', top: '20%' }}></div>

//       {/* Main glass banner */}
//       <div className="review-glass-card max-w-4xl w-full mx-auto p-8 md:p-12 relative z-10 text-center">
//         <div className="flex justify-center mb-6 space-x-2 review-fade-in">
//           {[...Array(5)].map((_, index) => (
//             <span key={index} className="review-star-icon text-2xl">★</span>
//           ))}
//         </div>

//         <div className="mb-2 review-fade-in">
//           <div className="inline-flex items-center">
//             <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold mr-3"></span>
//             <span className="text-sm uppercase tracking-widest text-gold">Testimonials</span>
//             <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold ml-3"></span>
//           </div>
//         </div>

//         <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 review-shimmer-text review-fade-in">
//           <span className="review-gold-text">What Our Users Say About Us</span>
//         </h1>

//         <p className="text-lg text-gray-300 mb-8 review-fade-in">
//           Real Stories. Authentic Experiences. Trusted by Style Enthusiasts.
//         </p>

//         <div className="review-fade-in">
//           <button
//             className="review-cta-button px-8 py-4 rounded-full text-black font-semibold text-lg flex items-center mx-auto"
//             onClick={() => navigate('/reviews')}
//           >
//             Read All Reviews
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewBanner;




import React, { useEffect } from 'react';
import './ReviewBanner.css';
import { useNavigate } from 'react-router-dom';

const ReviewBanner = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Decorative yellow balls removed as per your request
    // ✅ No extra elements appended in DOM now
  }, []);

  return (
    // <div className="review-banner relative overflow-hidden">
    // <div className="review-banner pt-10 pb-4 relative overflow-hidden">
    <div className="review-banner pt-10 pb-4 relative overflow-hidden">


      {/* Optional: Decorative lines only if needed */}
      <div className="review-decorative-line" style={{ top: '30%' }}></div>
      <div className="review-decorative-line" style={{ bottom: '40%' }}></div>
      <div className="review-vertical-line" style={{ left: '20%', top: '10%' }}></div>
      <div className="review-vertical-line" style={{ right: '30%', top: '20%' }}></div>

      {/* Main glass card */}
      <div className="review-glass-card max-w-4xl w-full mx-auto px-6 py-10 md:py-12 relative z-10 text-center">
        <div className="flex justify-center mb-5 space-x-2 review-fade-in">
          {[...Array(5)].map((_, index) => (
            <span key={index} className="review-star-icon text-2xl">★</span>
          ))}
        </div>

        <div className="mb-3 review-fade-in">
          <div className="inline-flex items-center">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold mr-3"></span>
            <span className="text-sm uppercase tracking-widest text-gold">Testimonials</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold ml-3"></span>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 review-shimmer-text review-fade-in">
          <span className="review-gold-text">What Our Users Say About Us</span>
        </h1>

        <p className="text-base md:text-lg text-gray-300 mb-6 review-fade-in">
          Real Stories. Authentic Experiences. Trusted by Style Enthusiasts.
        </p>

        <div className="review-fade-in">
          <button
            className="review-cta-button px-6 md:px-8 py-3 md:py-4 rounded-full text-black font-semibold text-base md:text-lg flex items-center mx-auto"
            onClick={() => navigate('/reviews')}
          >
            Read All Reviews
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewBanner;


// // import React, { useEffect, useState } from 'react';
// // import './ReviewCard.css';

// // const ReviewCard = () => {
// //   const [reviews, setReviews] = useState([]);
// //   const [name, setName] = useState('');
// //   const [rating, setRating] = useState(0);
// //   const [comment, setComment] = useState('');
// //   const [loaded, setLoaded] = useState(false);

// //   const reactionsList = [
// //     { emoji: '❤️', name: 'Love' },
// //     { emoji: '😂', name: 'Funny' },
// //     { emoji: '😮', name: 'Surprised' },
// //     { emoji: '😍', name: 'Adore' },
// //     { emoji: '🔥', name: 'Hot' },
// //   ];

// //   useEffect(() => {
// //     const stored = localStorage.getItem('glamAuraReviews');
// //     if (stored) {
// //       setReviews(JSON.parse(stored));
// //     }
// //     setLoaded(true);
// //   }, []);

// //   useEffect(() => {
// //     if (loaded) {
// //       localStorage.setItem('glamAuraReviews', JSON.stringify(reviews));
// //     }
// //   }, [reviews, loaded]);

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!name || !comment || rating === 0) return alert('Fill all fields');

// //     const newReview = {
// //       id: Date.now(),
// //       name,
// //       comment,
// //       rating,
// //       timestamp: new Date().toISOString(),
// //       likes: 0,
// //       dislikes: 0,
// //       userLiked: false,
// //       userDisliked: false,
// //       reactions: reactionsList.map(r => ({ ...r, count: 0, userReacted: false }))
// //     };

// //     setReviews([newReview, ...reviews]);
// //     setName('');
// //     setComment('');
// //     setRating(0);
// //   };

// //   const handleReset = () => {
// //     if (window.confirm('Reset all reviews?')) {
// //       setReviews([]);
// //       localStorage.removeItem('glamAuraReviews');
// //     }
// //   };

// //   const toggleReaction = (id, index) => {
// //     setReviews(prev =>
// //       prev.map(r => {
// //         if (r.id === id) {
// //           const updated = {
// //             ...r,
// //             reactions: r.reactions.map((reaction, i) => {
// //               if (i === index) {
// //                 const userReacted = !reaction.userReacted;
// //                 return {
// //                   ...reaction,
// //                   userReacted,
// //                   count: reaction.count + (userReacted ? 1 : -1)
// //                 };
// //               }
// //               return reaction;
// //             })
// //           };
// //           return updated;
// //         }
// //         return r;
// //       })
// //     );
// //   };

// //   const toggleLikeDislike = (id, type) => {
// //     setReviews(prev =>
// //       prev.map(r => {
// //         if (r.id === id) {
// //           const updated = { ...r };
// //           if (type === 'like') {
// //             updated.userLiked = !updated.userLiked;
// //             updated.likes += updated.userLiked ? 1 : -1;
// //             if (updated.userDisliked) {
// //               updated.userDisliked = false;
// //               updated.dislikes--;
// //             }
// //           } else {
// //             updated.userDisliked = !updated.userDisliked;
// //             updated.dislikes += updated.userDisliked ? 1 : -1;
// //             if (updated.userLiked) {
// //               updated.userLiked = false;
// //               updated.likes--;
// //             }
// //           }
// //           return updated;
// //         }
// //         return r;
// //       })
// //     );
// //   };

// //   return (
// //     <div className="container mx-auto p-5 text-white">
// //       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
// //         <div>
// //           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
// //           <p className="text-gray-400 text-lg">
// //             Share your experience with GlamAura. Help others glow with your feedback.
// //           </p>
// //         </div>

// //         <div>
// //           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
// //           <form onSubmit={handleSubmit} className="space-y-5">
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
// //               <input
// //                 type="text"
// //                 value={name}
// //                 onChange={e => setName(e.target.value)}
// //                 className="w-full px-4 py-3 rounded-lg text-white"
// //                 placeholder="Enter your name"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Rating</label>
// //               <div className="flex space-x-2 items-center">
// //                 {[1, 2, 3, 4, 5].map(i => (
// //                   <i
// //                     key={i}
// //                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
// //                     onClick={() => setRating(i)}
// //                   ></i>
// //                 ))}
// //                 <span className="ml-2 text-sm text-gray-400">{['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1]}</span>
// //               </div>
// //             </div>
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
// //               <textarea
// //                 rows="4"
// //                 value={comment}
// //                 onChange={e => setComment(e.target.value)}
// //                 className="w-full px-4 py-3 rounded-lg text-white"
// //                 placeholder="Share your thoughts..."
// //               ></textarea>
// //             </div>
// //             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
// //               Submit Review
// //             </button>
// //           </form>
// //         </div>
// //       </div>

// //       <div className="mt-14">
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-2xl md:text-3xl font-semibold gold-text">Customer Reviews</h2>
// //           <button onClick={handleReset} className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50">
// //             Reset All Reviews
// //           </button>
// //         </div>

// //         {reviews.length === 0 ? (
// //           <div className="text-center text-gray-500 py-10">
// //             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
// //             <p className="text-lg">No reviews yet. Be the first!</p>
// //           </div>
// //         ) : (
// //           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
// //             {reviews.map((r) => {
// //               const date = new Date(r.timestamp).toLocaleString();
// //               return (
// //                 <div key={r.id} className="review-card rounded-xl p-6" data-id={r.id}>
// //                   <div className="flex justify-between items-start mb-2">
// //                     <h3 className="text-lg font-semibold">{r.name}</h3>
// //                     <div className="flex space-x-1">
// //                       {[1, 2, 3, 4, 5].map(i => (
// //                         <i key={i} className={`fa-star star-rating ${i <= r.rating ? 'fas' : 'far'}`}></i>
// //                       ))}
// //                     </div>
// //                   </div>
// //                   <p className="text-gray-300 mb-3">{r.comment}</p>
// //                   <div className="text-xs text-gray-500 mb-3">{date}</div>

// //                   <div className="flex items-center space-x-3 mb-3">
// //                     <button onClick={() => toggleLikeDislike(r.id, 'like')} className={`like-btn px-3 py-1 rounded-lg border ${r.userLiked ? 'active' : ''}`}>
// //                       <i className="fas fa-thumbs-up"></i> {r.likes > 0 && <span className="ml-1">{r.likes}</span>}
// //                     </button>
// //                     <button onClick={() => toggleLikeDislike(r.id, 'dislike')} className={`dislike-btn px-3 py-1 rounded-lg border ${r.userDisliked ? 'active' : ''}`}>
// //                       <i className="fas fa-thumbs-down"></i> {r.dislikes > 0 && <span className="ml-1">{r.dislikes}</span>}
// //                     </button>
// //                   </div>

// //                   <div className="flex flex-wrap gap-2">
// //                     {r.reactions.map((reaction, index) => (
// //                       <button
// //                         key={index}
// //                         onClick={() => toggleReaction(r.id, index)}
// //                         className={`reaction-btn px-3 py-1 rounded-full border ${reaction.userReacted ? 'active glow' : ''}`}
// //                       >
// //                         <span>{reaction.emoji}</span>
// //                         {reaction.count > 0 && <span className="ml-1 text-sm">{reaction.count}</span>}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ReviewCard;


// // import React, { useEffect, useState } from 'react';
// // import './ReviewCard.css';

// // const ReviewCard = () => {
// //   const [reviews, setReviews] = useState([]);
// //   const [name, setName] = useState('');
// //   const [rating, setRating] = useState(0);
// //   const [comment, setComment] = useState('');

// //   const reactionsList = [
// //     { emoji: '❤️', name: 'Love' },
// //     { emoji: '😂', name: 'Funny' },
// //     { emoji: '😮', name: 'Surprised' },
// //     { emoji: '😍', name: 'Adore' },
// //     { emoji: '🔥', name: 'Hot' },
// //   ];

// //   // Load reviews from localStorage on component mount
// //   useEffect(() => {
// //     try {
// //       const stored = localStorage.getItem('glamAuraReviews');
// //       if (stored) {
// //         const parsedReviews = JSON.parse(stored);
// //         console.log('Loaded reviews:', parsedReviews); // Debug log
// //         setReviews(parsedReviews);
// //       }
// //     } catch (error) {
// //       console.error('Error loading reviews:', error);
// //     }
// //   }, []);

// //   // Save reviews to localStorage whenever reviews change
// //   useEffect(() => {
// //     if (reviews.length > 0) {
// //       try {
// //         localStorage.setItem('glamAuraReviews', JSON.stringify(reviews));
// //         console.log('Saved reviews:', reviews); // Debug log
// //       } catch (error) {
// //         console.error('Error saving reviews:', error);
// //       }
// //     }
// //   }, [reviews]);

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!name.trim() || !comment.trim() || rating === 0) {
// //       return alert('Please fill all fields');
// //     }

// //     const newReview = {
// //       id: Date.now(),
// //       name: name.trim(),
// //       comment: comment.trim(),
// //       rating,
// //       timestamp: new Date().toISOString(),
// //       likes: 0,
// //       dislikes: 0,
// //       userLiked: false,
// //       userDisliked: false,
// //       reactions: reactionsList.map(r => ({ ...r, count: 0, userReacted: false }))
// //     };

// //     setReviews(prevReviews => [newReview, ...prevReviews]);
// //     setName('');
// //     setComment('');
// //     setRating(0);
// //   };

// //   const handleReset = () => {
// //     if (window.confirm('Are you sure you want to reset all reviews?')) {
// //       setReviews([]);
// //       localStorage.removeItem('glamAuraReviews');
// //     }
// //   };

// //   const toggleReaction = (reviewId, reactionIndex) => {
// //     setReviews(prevReviews =>
// //       prevReviews.map(review => {
// //         if (review.id === reviewId) {
// //           const updatedReactions = review.reactions.map((reaction, index) => {
// //             if (index === reactionIndex) {
// //               const wasReacted = reaction.userReacted;
// //               return {
// //                 ...reaction,
// //                 userReacted: !wasReacted,
// //                 count: Math.max(0, reaction.count + (wasReacted ? -1 : 1))
// //               };
// //             }
// //             return reaction;
// //           });

// //           return {
// //             ...review,
// //             reactions: updatedReactions
// //           };
// //         }
// //         return review;
// //       })
// //     );
// //   };

// //   const toggleLikeDislike = (reviewId, type) => {
// //     setReviews(prevReviews =>
// //       prevReviews.map(review => {
// //         if (review.id === reviewId) {
// //           const updated = { ...review };
          
// //           if (type === 'like') {
// //             const wasLiked = updated.userLiked;
// //             updated.userLiked = !wasLiked;
// //             updated.likes = Math.max(0, updated.likes + (wasLiked ? -1 : 1));
            
// //             // If user liked, remove dislike if it was active
// //             if (!wasLiked && updated.userDisliked) {
// //               updated.userDisliked = false;
// //               updated.dislikes = Math.max(0, updated.dislikes - 1);
// //             }
// //           } else if (type === 'dislike') {
// //             const wasDisliked = updated.userDisliked;
// //             updated.userDisliked = !wasDisliked;
// //             updated.dislikes = Math.max(0, updated.dislikes + (wasDisliked ? -1 : 1));
            
// //             // If user disliked, remove like if it was active
// //             if (!wasDisliked && updated.userLiked) {
// //               updated.userLiked = false;
// //               updated.likes = Math.max(0, updated.likes - 1);
// //             }
// //           }
          
// //           return updated;
// //         }
// //         return review;
// //       })
// //     );
// //   };

// //   return (
// //     <div className="container mx-auto p-5 text-white">
// //       <div className="grid lg:grid-cols-2 gap-10 form-container rounded-xl border border-gray-800 p-6">
// //         <div>
// //           <h2 className="text-3xl font-bold gold-text mb-4">GlamAura Reviews</h2>
// //           <p className="text-gray-400 text-lg">
// //             Share your experience with GlamAura. Help others glow with your feedback.
// //           </p>
// //         </div>

// //         <div>
// //           <h2 className="text-2xl font-semibold mb-6 text-white">Share Your Experience</h2>
// //           <form onSubmit={handleSubmit} className="space-y-5">
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Your Name</label>
// //               <input
// //                 type="text"
// //                 value={name}
// //                 onChange={e => setName(e.target.value)}
// //                 className="w-full px-4 py-3 rounded-lg text-white"
// //                 placeholder="Enter your name"
// //                 required
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Rating</label>
// //               <div className="flex space-x-2 items-center">
// //                 {[1, 2, 3, 4, 5].map(i => (
// //                   <i
// //                     key={i}
// //                     className={`fa-star text-2xl cursor-pointer star-rating ${i <= rating ? 'fas' : 'far'}`}
// //                     onClick={() => setRating(i)}
// //                   ></i>
// //                 ))}
// //                 <span className="ml-2 text-sm text-gray-400">
// //                   {rating > 0 ? ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1] : 'Select rating'}
// //                 </span>
// //               </div>
// //             </div>
// //             <div>
// //               <label className="block text-sm text-gray-300 mb-1">Your Review</label>
// //               <textarea
// //                 rows="4"
// //                 value={comment}
// //                 onChange={e => setComment(e.target.value)}
// //                 className="w-full px-4 py-3 rounded-lg text-white"
// //                 placeholder="Share your thoughts..."
// //                 required
// //               ></textarea>
// //             </div>
// //             <button type="submit" className="submit-btn w-full py-3 px-6 rounded-lg text-black font-medium">
// //               Submit Review
// //             </button>
// //           </form>
// //         </div>
// //       </div>

// //       <div className="mt-14">
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-2xl md:text-3xl font-semibold gold-text">
// //             Customer Reviews {reviews.length > 0 && <span className="text-lg text-gray-400">({reviews.length})</span>}
// //           </h2>
// //           {reviews.length > 0 && (
// //             <button 
// //               onClick={handleReset} 
// //               className="reset-btn text-sm py-2 px-4 rounded-lg border border-red-800 text-red-300 bg-red-900 bg-opacity-30 hover:bg-opacity-50"
// //             >
// //               Reset All Reviews
// //             </button>
// //           )}
// //         </div>

// //         {reviews.length === 0 ? (
// //           <div className="text-center text-gray-500 py-10">
// //             <i className="far fa-comment-dots text-5xl mb-4 gold-text"></i>
// //             <p className="text-lg">No reviews yet. Be the first!</p>
// //           </div>
// //         ) : (
// //           <div className="grid lg:grid-cols-2 gap-6 custom-scrollbar max-h-[800px] overflow-y-auto pr-2">
// //             {reviews.map((review) => {
// //               const date = new Date(review.timestamp).toLocaleString();
// //               return (
// //                 <div key={review.id} className="review-card rounded-xl p-6" data-id={review.id}>
// //                   <div className="flex justify-between items-start mb-2">
// //                     <h3 className="text-lg font-semibold">{review.name}</h3>
// //                     <div className="flex space-x-1">
// //                       {[1, 2, 3, 4, 5].map(i => (
// //                         <i key={i} className={`fa-star star-rating ${i <= review.rating ? 'fas' : 'far'}`}></i>
// //                       ))}
// //                     </div>
// //                   </div>
// //                   <p className="text-gray-300 mb-3">{review.comment}</p>
// //                   <div className="text-xs text-gray-500 mb-3">{date}</div>

// //                   <div className="flex items-center space-x-3 mb-3">
// //                     <button 
// //                       onClick={() => toggleLikeDislike(review.id, 'like')} 
// //                       className={`like-btn px-3 py-1 rounded-lg border transition-colors ${
// //                         review.userLiked ? 'active border-green-500 bg-green-500 bg-opacity-20' : 'border-gray-600'
// //                       }`}
// //                     >
// //                       <i className="fas fa-thumbs-up"></i> 
// //                       {review.likes > 0 && <span className="ml-1">{review.likes}</span>}
// //                     </button>
// //                     <button 
// //                       onClick={() => toggleLikeDislike(review.id, 'dislike')} 
// //                       className={`dislike-btn px-3 py-1 rounded-lg border transition-colors ${
// //                         review.userDisliked ? 'active border-red-500 bg-red-500 bg-opacity-20' : 'border-gray-600'
// //                       }`}
// //                     >
// //                       <i className="fas fa-thumbs-down"></i> 
// //                       {review.dislikes > 0 && <span className="ml-1">{review.dislikes}</span>}
// //                     </button>
// //                   </div>

// //                   <div className="flex flex-wrap gap-2">
// //                     {review.reactions.map((reaction, index) => (
// //                       <button
// //                         key={index}
// //                         onClick={() => toggleReaction(review.id, index)}
// //                         className={`reaction-btn px-3 py-1 rounded-full border transition-all duration-200 ${
// //                           reaction.userReacted 
// //                             ? 'active glow border-yellow-500 bg-yellow-500 bg-opacity-20 scale-105' 
// //                             : 'border-gray-600 hover:border-gray-500'
// //                         }`}
// //                         title={reaction.name}
// //                       >
// //                         <span className="text-lg">{reaction.emoji}</span>
// //                         {reaction.count > 0 && <span className="ml-1 text-sm font-medium">{reaction.count}</span>}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ReviewCard;


// import React, { useEffect, useState } from 'react';
// import './ReviewCard.css';

// const ReviewCard = () => {
//   const [reviews, setReviews] = useState([]);
//   const [name, setName] = useState('');
//   const [rating, setRating] = useState(0);
//   const [comment, setComment] = useState('');
//   const [loaded, setLoaded] = useState(false);

//   const reactionsList = [
//     { emoji: '❤️', name: 'Love' },
//     { emoji: '😂', name: 'Funny' },
//     { emoji: '😮', name: 'Surprised' },
//     { emoji: '😍', name: 'Adore' },
//     { emoji: '🔥', name: 'Hot' },
//   ];

//   // Load reviews from localStorage on first load
//   useEffect(() => {
//     const stored = localStorage.getItem('glamAuraReviews');
//     if (stored) {
//       setReviews(JSON.parse(stored));
//     }
//     setLoaded(true);
//   }, []);

//   // Save reviews to localStorage only when they change
//   useEffect(() => {
//     if (loaded) {
//       localStorage.setItem('glamAuraReviews', JSON.stringify(reviews));
//     }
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
//       prev.map(review => {
//         if (review.id === id) {
//           const updatedReactions = review.reactions.map((reaction, i) => {
//             if (i === index) {
//               const userReacted = !reaction.userReacted;
//               const newCount = reaction.count + (userReacted ? 1 : -1);
//               return {
//                 ...reaction,
//                 userReacted,
//                 count: newCount >= 0 ? newCount : 0,
//               };
//             }
//             return reaction;
//           });

//           return {
//             ...review,
//             reactions: updatedReactions
//           };
//         }
//         return review;
//       })
//     );
//   };

//   const toggleLikeDislike = (id, type) => {
//     setReviews(prev =>
//       prev.map(r => {
//         if (r.id === id) {
//           const updated = { ...r };
//           if (type === 'like') {
//             const willLike = !updated.userLiked;
//             updated.likes += willLike ? 1 : -1;
//             updated.userLiked = willLike;
//             if (updated.userDisliked) {
//               updated.dislikes -= 1;
//               updated.userDisliked = false;
//             }
//           } else {
//             const willDislike = !updated.userDisliked;
//             updated.dislikes += willDislike ? 1 : -1;
//             updated.userDisliked = willDislike;
//             if (updated.userLiked) {
//               updated.likes -= 1;
//               updated.userLiked = false;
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
//                         <span className="ml-1 text-sm">{reaction.count}</span>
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



// import React, { useState } from 'react';

// const ReviewCard = () => {
//   // Initial sample data for testing
//   const [reviews, setReviews] = useState([
//     {
//       id: 1,
//       name: 'Priya Sharma',
//       comment: 'Amazing product! Really loved the quality and service.',
//       rating: 5,
//       timestamp: new Date().toISOString(),
//       likes: 2,
//       dislikes: 0,
//       userLiked: false,
//       userDisliked: false,
//       reactions: [
//         { emoji: '❤️', name: 'Love', count: 3, userReacted: false },
//         { emoji: '😂', name: 'Funny', count: 0, userReacted: false },
//         { emoji: '😮', name: 'Surprised', count: 1, userReacted: false },
//         { emoji: '😍', name: 'Adore', count: 2, userReacted: false },
//         { emoji: '🔥', name: 'Hot', count: 1, userReacted: false },
//       ]
//     }
//   ]);
  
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

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !comment.trim() || rating === 0) {
//       alert('Please fill all fields!');
//       return;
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

//     setReviews(prev => [newReview, ...prev]);
    
//     // Clear form
//     setName('');
//     setComment('');
//     setRating(0);
    
//     alert('Review submitted successfully! 🎉');
//   };

//   const handleReset = () => {
//     if (window.confirm('Are you sure you want to reset all reviews?')) {
//       setReviews([]);
//     }
//   };

//   const toggleReaction = (reviewId, reactionIndex) => {
//     console.log(`Toggling reaction ${reactionIndex} for review ${reviewId}`); // Debug
    
//     setReviews(prev => 
//       prev.map(review => {
//         if (review.id === reviewId) {
//           const newReactions = [...review.reactions];
//           const reaction = newReactions[reactionIndex];
          
//           // Toggle the reaction
//           newReactions[reactionIndex] = {
//             ...reaction,
//             userReacted: !reaction.userReacted,
//             count: reaction.userReacted ? 
//               Math.max(0, reaction.count - 1) : 
//               reaction.count + 1
//           };
          
//           console.log('Updated reaction:', newReactions[reactionIndex]); // Debug
          
//           return {
//             ...review,
//             reactions: newReactions
//           };
//         }
//         return review;
//       })
//     );
//   };

//   const toggleLikeDislike = (reviewId, type) => {
//     console.log(`Toggling ${type} for review ${reviewId}`); // Debug
    
//     setReviews(prev =>
//       prev.map(review => {
//         if (review.id === reviewId) {
//           let newReview = { ...review };
          
//           if (type === 'like') {
//             if (newReview.userLiked) {
//               // Remove like
//               newReview.userLiked = false;
//               newReview.likes = Math.max(0, newReview.likes - 1);
//             } else {
//               // Add like
//               newReview.userLiked = true;
//               newReview.likes = newReview.likes + 1;
              
//               // Remove dislike if present
//               if (newReview.userDisliked) {
//                 newReview.userDisliked = false;
//                 newReview.dislikes = Math.max(0, newReview.dislikes - 1);
//               }
//             }
//           } else if (type === 'dislike') {
//             if (newReview.userDisliked) {
//               // Remove dislike
//               newReview.userDisliked = false;
//               newReview.dislikes = Math.max(0, newReview.dislikes - 1);
//             } else {
//               // Add dislike
//               newReview.userDisliked = true;
//               newReview.dislikes = newReview.dislikes + 1;
              
//               // Remove like if present
//               if (newReview.userLiked) {
//                 newReview.userLiked = false;
//                 newReview.likes = Math.max(0, newReview.likes - 1);
//               }
//             }
//           }
          
//           console.log('Updated review:', newReview); // Debug
//           return newReview;
//         }
//         return review;
//       })
//     );
//   };

//   const getRatingText = (rating) => {
//     const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
//     return texts[rating] || 'Select rating';
//   };

//   const formatDate = (timestamp) => {
//     return new Date(timestamp).toLocaleDateString('en-IN', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
//       <div className="container mx-auto p-6">
//         {/* Header Section */}
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent mb-4">
//             ✨ GlamAura Reviews ✨
//           </h1>
//           <p className="text-xl text-gray-300">
//             Share your glamorous experience and help others shine! 💫
//           </p>
//         </div>

//         {/* Form Section */}
//         <div className="max-w-4xl mx-auto mb-12">
//           <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-2xl border border-gray-700 p-8">
//             <h2 className="text-3xl font-semibold mb-6 text-center bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
//               Share Your Experience
//             </h2>
            
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Your Name *
//                   </label>
//                   <input
//                     type="text"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
//                     placeholder="Enter your beautiful name"
//                     required
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Rating * <span className="text-yellow-400 ml-2">{getRatingText(rating)}</span>
//                   </label>
//                   <div className="flex space-x-2">
//                     {[1, 2, 3, 4, 5].map(i => (
//                       <button
//                         key={i}
//                         type="button"
//                         onClick={() => setRating(i)}
//                         className={`text-3xl transition-all duration-200 hover:scale-110 ${
//                           i <= rating ? 'text-yellow-400' : 'text-gray-500'
//                         }`}
//                       >
//                         ⭐
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   Your Review *
//                 </label>
//                 <textarea
//                   rows="4"
//                   value={comment}
//                   onChange={(e) => setComment(e.target.value)}
//                   className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
//                   placeholder="Share your glamorous thoughts and experience..."
//                   required
//                 ></textarea>
//               </div>
              
//               <button 
//                 type="submit" 
//                 className="w-full py-4 bg-gradient-to-r from-pink-500 to-yellow-500 text-black font-bold rounded-lg hover:from-pink-600 hover:to-yellow-600 transform hover:scale-105 transition-all duration-200 shadow-lg"
//               >
//                 ✨ Submit Review ✨
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* Reviews Section */}
//         <div className="max-w-6xl mx-auto">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
//               Customer Reviews ({reviews.length})
//             </h2>
//             {reviews.length > 0 && (
//               <button 
//                 onClick={handleReset}
//                 className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
//               >
//                 🗑️ Reset All
//               </button>
//             )}
//           </div>

//           {reviews.length === 0 ? (
//             <div className="text-center py-20">
//               <div className="text-6xl mb-4">💬</div>
//               <p className="text-xl text-gray-400">No reviews yet. Be the first to share! ✨</p>
//             </div>
//           ) : (
//             <div className="grid lg:grid-cols-2 gap-6">
//               {reviews.map((review) => (
//                 <div 
//                   key={review.id} 
//                   className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-2xl border border-gray-700 p-6 hover:border-pink-400 transition-all duration-300"
//                 >
//                   {/* Review Header */}
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <h3 className="text-xl font-semibold text-pink-300">{review.name}</h3>
//                       <p className="text-sm text-gray-400">{formatDate(review.timestamp)}</p>
//                     </div>
//                     <div className="flex space-x-1">
//                       {[1, 2, 3, 4, 5].map(i => (
//                         <span 
//                           key={i} 
//                           className={`text-lg ${i <= review.rating ? 'text-yellow-400' : 'text-gray-600'}`}
//                         >
//                           ⭐
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Review Comment */}
//                   <p className="text-gray-300 mb-4 leading-relaxed">{review.comment}</p>

//                   {/* Like/Dislike Buttons */}
//                   <div className="flex items-center space-x-4 mb-4">
//                     <button 
//                       onClick={() => toggleLikeDislike(review.id, 'like')}
//                       className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${
//                         review.userLiked 
//                           ? 'border-green-400 bg-green-400 bg-opacity-20 text-green-300' 
//                           : 'border-gray-600 text-gray-400 hover:border-green-400 hover:text-green-300'
//                       }`}
//                     >
//                       <span>👍</span>
//                       <span className="font-medium">{review.likes || 0}</span>
//                     </button>
                    
//                     <button 
//                       onClick={() => toggleLikeDislike(review.id, 'dislike')}
//                       className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${
//                         review.userDisliked 
//                           ? 'border-red-400 bg-red-400 bg-opacity-20 text-red-300' 
//                           : 'border-gray-600 text-gray-400 hover:border-red-400 hover:text-red-300'
//                       }`}
//                     >
//                       <span>👎</span>
//                       <span className="font-medium">{review.dislikes || 0}</span>
//                     </button>
//                   </div>

//                   {/* Reaction Buttons */}
//                   <div className="flex flex-wrap gap-2">
//                     {review.reactions.map((reaction, index) => (
//                       <button
//                         key={index}
//                         onClick={() => toggleReaction(review.id, index)}
//                         className={`flex items-center space-x-2 px-3 py-2 rounded-full border-2 transition-all duration-200 transform hover:scale-105 ${
//                           reaction.userReacted 
//                             ? 'border-yellow-400 bg-yellow-400 bg-opacity-20 text-yellow-300 shadow-lg' 
//                             : 'border-gray-600 text-gray-400 hover:border-yellow-400 hover:text-yellow-300'
//                         }`}
//                         title={reaction.name}
//                       >
//                         <span className="text-lg">{reaction.emoji}</span>
//                         <span className="font-bold text-sm">{reaction.count}</span>
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;