// // import React, { useEffect } from 'react';
// // import '../components/WhyGlamAura.css'; // Make sure to move your CSS into this file

// // const WhyGlamAura = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver((entries) => {
// //       entries.forEach(entry => {
// //         if (entry.isIntersecting) {
// //           entry.target.classList.add('animate-fade-in-up');
// //           observer.unobserve(entry.target);
// //         }
// //       });
// //     }, { threshold: 0.1 });

// //     document.querySelectorAll('.card-border').forEach(card => {
// //       observer.observe(card);
// //     });

// //     const animateCounter = (id, end, duration) => {
// //       const obj = document.getElementById(id);
// //       let start = 0;
// //       const range = end - start;
// //       const increment = end > start ? 1 : -1;
// //       const stepTime = Math.abs(Math.floor(duration / range));
// //       let current = start;

// //       const timer = setInterval(() => {
// //         current += increment;
// //         obj.innerHTML = current.toLocaleString();
// //         if (current === end) clearInterval(timer);
// //       }, stepTime);
// //     };

// //     const counterObserver = new IntersectionObserver((entries) => {
// //       if (entries[0].isIntersecting) {
// //         setTimeout(() => {
// //           animateCounter('counter1', 500, 1500); // limited to 500
// //           animateCounter('counter2', 250, 2500);
// //           animateCounter('counter3', 1000000, 3000);
// //           animateCounter('counter4', 45, 1500);
// //         }, 500);
// //         counterObserver.unobserve(entries[0].target);
// //       }
// //     }, { threshold: 0.5 });

// //     const counterSection = document.querySelector('.mt-20');
// //     if (counterSection) counterObserver.observe(counterSection);
// //   }, []);

// //   return (
// //     <section className="bg-black text-white py-20 px-4 relative overflow-hidden" id="why-glamaura">
// //       {/* Decorative Lines */}
// //       <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-yellow-600 to-transparent opacity-10"></div>
// //       <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent opacity-10"></div>

// //       {/* Content */}
// //       <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
// //         {/* Left Column */}
// //         <div className="w-full lg:w-2/5 space-y-6">
// //           <div className="opacity-0 animate-fade-in-up delay-100">
// //             <h2 className="text-yellow-400 uppercase tracking-widest text-sm mb-2">Experience Excellence</h2>
// //             <h1 className="text-4xl md:text-5xl font-bold leading-tight font-display">
// //               Why <span className="shimmer-text">GlamAura</span>?
// //             </h1>
// //           </div>

// //           <p className="text-gray-300 text-lg opacity-0 animate-fade-in-up delay-200">
// //             At GlamAura, we blend cutting-edge technology with timeless fashion to craft a style experience as unique as you. Discover your digital wardrobe evolution, powered by AI.
// //           </p>

// //           <div className="pt-4 opacity-0 animate-fade-in-up delay-300">
// //             <a href="#learn-more" className="inline-block bg-transparent border-2 border-yellow-400 text-yellow-400 font-semibold px-6 py-3 rounded-full transition hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_15px_rgba(250,204,21,0.5)]">
// //               Discover More
// //             </a>
// //           </div>
// //         </div>

// //         {/* Right Column: Feature Cards */}
// //         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {[
// //             {
// //               title: "AI Style Matching",
// //               desc: "Get style suggestions using AI that evolve with you.",
// //               icon: "M12 2L1 21h22L12 2zm0 4.6L19.1 19H4.9L12 6.6zm-1 9.4v2h2v-2h-2zm0-6v5h2V10h-2z"
// //             },
// //             {
// //               title: "Virtual Fitting Room",
// //               desc: "Try-on in 3D before purchase with our advanced tech.",
// //               icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-5-9h10v2H7z"
// //             },
// //             {
// //               title: "Personal Stylist",
// //               desc: "Connect with AI + expert stylists for custom advice.",
// //               icon: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3z..."
// //             },
// //             {
// //               title: "Sustainable Fashion",
// //               desc: "We recommend brands that are stylish and ethical.",
// //               icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10..."
// //             }
// //           ].map((card, i) => (
// //             <div key={i} className={`card-border rounded-xl p-6 hover:scale-105 transition-all duration-500 opacity-0 animate-fade-in-up delay-${(i + 4) * 100}`}>
// //               <div className="icon-container w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center mb-4">
// //                 <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
// //                   <path d={card.icon} />
// //                 </svg>
// //               </div>
// //               <h3 className="font-bold text-xl mb-2 text-white">{card.title}</h3>
// //               <p className="text-gray-300">{card.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Counters */}
// //       <div className="mt-20 opacity-0 animate-fade-in-up delay-800">
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
// //           {[
// //             { id: 'counter1', label: 'Happy Clients' },
// //             { id: 'counter2', label: 'Fashion Brands' },
// //             { id: 'counter3', label: 'Style Matches' },
// //             { id: 'counter4', label: 'Countries' }
// //           ].map((item, index) => (
// //             <div key={index} className="p-4">
// //               <div id={item.id} className="text-4xl md:text-5xl font-bold shimmer-text">0</div>
// //               <p className="text-gray-400 mt-2">{item.label}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default WhyGlamAura;


// // import React, { useEffect } from 'react';
// // import './WhyGlamAura.css';

// // const WhyGlamAura = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver(
// //       entries => {
// //         entries.forEach(entry => {
// //           if (entry.isIntersecting) {
// //             entry.target.classList.add('animate-fade-in-up');
// //             observer.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.1 }
// //     );

// //     document.querySelectorAll('.fade-section').forEach(el => {
// //       observer.observe(el);
// //     });

// //     // Counter logic
// //     const animateCounter = (id, end, duration) => {
// //       const el = document.getElementById(id);
// //       let start = 0;
// //       const range = end - start;
// //       const increment = end > start ? 1 : -1;
// //       const stepTime = Math.abs(Math.floor(duration / range));
// //       const timer = setInterval(() => {
// //         start += increment;
// //         el.innerText = start.toLocaleString();
// //         if (start === end) clearInterval(timer);
// //       }, stepTime);
// //     };

// //     const counterSection = document.getElementById('counters');
// //     const counterObserver = new IntersectionObserver(
// //       entries => {
// //         if (entries[0].isIntersecting) {
// //           animateCounter('counter1', 500, 2000);
// //           animateCounter('counter2', 250, 2000);
// //           animateCounter('counter3', 1000, 2000);
// //           animateCounter('counter4', 45, 2000);
// //           counterObserver.unobserve(counterSection);
// //         }
// //       },
// //       { threshold: 0.3 }
// //     );

// //     if (counterSection) counterObserver.observe(counterSection);
// //   }, []);

// //   return (
// //     <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
// //       <div className="decor-line-vertical"></div>
// //       <div className="decor-line-horizontal"></div>

// //       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
// //         {/* Left */}
// //         <div className="w-full lg:w-2/5 space-y-6 fade-section">
// //           <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Why <span className="shimmer-text">GlamAura</span>?
// //           </h1>
// //           <p className="text-gray-300">
// //             At GlamAura, we blend cutting-edge technology with timeless fashion principles to create a truly unique style journey tailored just for you.
// //           </p>
// //           <a
// //             href="#learn-more"
// //             className="inline-block border-2 border-glam-gold text-glam-gold px-6 py-3 rounded-full hover:bg-glam-gold hover:text-black transition-all"
// //           >
// //             Discover More
// //           </a>
// //         </div>

// //         {/* Right */}
// //         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {[
// //             {
// //               title: 'AI Style Matching',
// //               desc: 'Get personalized looks based on your taste using our smart AI engine.',
// //               icon: '💡',
// //             },
// //             {
// //               title: 'Virtual Fitting Room',
// //               desc: 'Visualize outfits on your body before buying with 3D tech.',
// //               icon: '🧍‍♂️',
// //             },
// //             {
// //               title: 'Personal Stylist',
// //               desc: 'AI + human stylist recommendations tailored for you.',
// //               icon: '👗',
// //             },
// //             {
// //               title: 'Sustainable Fashion',
// //               desc: 'Shop fashion that fits your values and the planet.',
// //               icon: '🌱',
// //             },
// //           ].map((item, i) => (
// //             <div key={i} className="card-border rounded-xl p-6 fade-section transition hover:scale-105">
// //               <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
// //                 <span className="text-2xl">{item.icon}</span>
// //               </div>
// //               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
// //               <p className="text-gray-400">{item.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Counters */}
// //       <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
// //         {[
// //           ['Happy Clients', 'counter1'],
// //           ['Fashion Brands', 'counter2'],
// //           ['Style Matches', 'counter3'],
// //           ['Countries', 'counter4'],
// //         ].map(([label, id]) => (
// //           <div key={id}>
// //             <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
// //             <p className="text-gray-400 mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default WhyGlamAura;


// // import React, { useEffect } from 'react';
// // import { Link } from 'react-router-dom'; // 👈 Add this
// // import './WhyGlamAura.css';

// // const WhyGlamAura = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver(
// //       entries => {
// //         entries.forEach(entry => {
// //           if (entry.isIntersecting) {
// //             entry.target.classList.add('animate-fade-in-up');
// //             observer.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.1 }
// //     );

// //     document.querySelectorAll('.fade-section').forEach(el => {
// //       observer.observe(el);
// //     });

// //     const animateCounter = (id, end, duration) => {
// //       const el = document.getElementById(id);
// //       let start = 0;
// //       const range = end - start;
// //       const increment = end > start ? 1 : -1;
// //       const stepTime = Math.abs(Math.floor(duration / range));
// //       const timer = setInterval(() => {
// //         start += increment;
// //         el.innerText = start.toLocaleString();
// //         if (start === end) clearInterval(timer);
// //       }, stepTime);
// //     };

// //     const counterSection = document.getElementById('counters');
// //     const counterObserver = new IntersectionObserver(
// //       entries => {
// //         if (entries[0].isIntersecting) {
// //           animateCounter('counter1', 500, 2000);
// //           animateCounter('counter2', 250, 2000);
// //           animateCounter('counter3', 1000, 2000);
// //           animateCounter('counter4', 45, 2000);
// //           counterObserver.unobserve(counterSection);
// //         }
// //       },
// //       { threshold: 0.3 }
// //     );

// //     if (counterSection) counterObserver.observe(counterSection);
// //   }, []);

// //   return (
// //     <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
// //       <div className="decor-line-vertical"></div>
// //       <div className="decor-line-horizontal"></div>

// //       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
// //         {/* Left */}
// //         <div className="w-full lg:w-2/5 space-y-6 fade-section">
// //           <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Why <span className="shimmer-text">GlamAura</span>?
// //           </h1>
// //           <p className="text-gray-300">
// //             At GlamAura, we blend cutting-edge technology with timeless fashion principles to create a truly unique style journey tailored just for you.
// //           </p>

// //           {/* 👇 Updated Discover More button with Link */}
// //           <Link
// //             to="/glamstore"
// //             className="inline-block border-2 border-glam-gold text-glam-gold px-6 py-3 rounded-full hover:bg-glam-gold hover:text-black transition-all"
// //           >
// //             Discover More
// //           </Link>
// //         </div>

// //         {/* Right */}
// //         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {[
// //             {
// //               title: 'AI Style Matching',
// //               desc: 'Get personalized looks based on your taste using our smart AI engine.',
// //               icon: '💡',
// //             },
// //             {
// //               title: 'Virtual Fitting Room',
// //               desc: 'Visualize outfits on your body before buying with 3D tech.',
// //               icon: '🧍‍♂️',
// //             },
// //             {
// //               title: 'Personal Stylist',
// //               desc: 'AI + human stylist recommendations tailored for you.',
// //               icon: '👗',
// //             },
// //             {
// //               title: 'Sustainable Fashion',
// //               desc: 'Shop fashion that fits your values and the planet.',
// //               icon: '🌱',
// //             },
// //           ].map((item, i) => (
// //             <div key={i} className="card-border rounded-xl p-6 fade-section transition hover:scale-105">
// //               <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
// //                 <span className="text-2xl">{item.icon}</span>
// //               </div>
// //               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
// //               <p className="text-gray-400">{item.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Counters */}
// //       <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
// //         {[
// //           ['Happy Clients', 'counter1'],
// //           ['Fashion Brands', 'counter2'],
// //           ['Style Matches', 'counter3'],
// //           ['Countries', 'counter4'],
// //         ].map(([label, id]) => (
// //           <div key={id}>
// //             <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
// //             <p className="text-gray-400 mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default WhyGlamAura;


// // import React, { useEffect } from 'react';
// // import { Link } from 'react-router-dom';
// // import './WhyGlamAura.css';

// // const WhyGlamAura = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver(
// //       entries => {
// //         entries.forEach(entry => {
// //           if (entry.isIntersecting) {
// //             entry.target.classList.add('animate-fade-in-up');
// //             observer.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.1 }
// //     );

// //     document.querySelectorAll('.fade-section').forEach(el => {
// //       observer.observe(el);
// //     });

// //     const animateCounter = (id, end, duration) => {
// //       const el = document.getElementById(id);
// //       let start = 0;
// //       const range = end - start;
// //       const increment = end > start ? 1 : -1;
// //       const stepTime = Math.abs(Math.floor(duration / range));
// //       const timer = setInterval(() => {
// //         start += increment;
// //         el.innerText = start.toLocaleString();
// //         if (start === end) clearInterval(timer);
// //       }, stepTime);
// //     };

// //     const counterSection = document.getElementById('counters');
// //     const counterObserver = new IntersectionObserver(
// //       entries => {
// //         if (entries[0].isIntersecting) {
// //           animateCounter('counter1', 500, 2000);
// //           animateCounter('counter2', 250, 2000);
// //           animateCounter('counter3', 1000, 2000);
// //           animateCounter('counter4', 45, 2000);
// //           counterObserver.unobserve(counterSection);
// //         }
// //       },
// //       { threshold: 0.3 }
// //     );

// //     if (counterSection) counterObserver.observe(counterSection);
// //   }, []);

// //   return (
// //     <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
// //       <div className="decor-line-vertical"></div>
// //       <div className="decor-line-horizontal"></div>

// //       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
// //         {/* Left */}
// //         <div className="w-full lg:w-2/5 space-y-6 fade-section">
// //           <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Why <span className="shimmer-text">GlamAura</span>?
// //           </h1>
// //           <p className="text-gray-300">
// //             Discover how GlamAura simplifies fashion. From personalized outfit suggestions to innovative AI tools and a dedicated feedback space — we make styling smart, easy, and enjoyable.
// //           </p>

// //           <Link
// //             to="/glamstore"
// //             className="inline-block border-2 border-glam-gold text-glam-gold px-6 py-3 rounded-full hover:bg-glam-gold hover:text-black transition-all"
// //           >
// //             Discover More
// //           </Link>
// //         </div>

// //         {/* Right */}
// //         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {[
// //             {
// //               title: 'Style Suggestion Form',
// //               desc: 'Fill out a short form and receive AI-curated outfit suggestions that suit your unique preferences.',
// //               icon: '📝',
// //             },
// //             {
// //               title: 'AI-Powered Fashion Tools',
// //               desc: 'Access advanced tools that analyze trends, suggest colors, and create intelligent fashion recommendations.',
// //               icon: '🤖',
// //             },
// //             {
// //               title: 'Feedback & Reviews',
// //               desc: 'See what others think and leave your own feedback to help us improve your experience.',
// //               icon: '💬',
// //             },
// //           ].map((item, i) => (
// //             <div key={i} className="card-border rounded-xl p-6 fade-section transition hover:scale-105">
// //               <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
// //                 <span className="text-2xl">{item.icon}</span>
// //               </div>
// //               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
// //               <p className="text-gray-400">{item.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Counters */}
// //       <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
// //         {[
// //           ['Happy Clients', 'counter1'],
// //           ['Fashion Brands', 'counter2'],
// //           ['Style Matches', 'counter3'],
// //           ['Countries', 'counter4'],
// //         ].map(([label, id]) => (
// //           <div key={id}>
// //             <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
// //             <p className="text-gray-400 mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default WhyGlamAura;


// // import React, { useEffect } from 'react';
// // import { Link } from 'react-router-dom';
// // import './WhyGlamAura.css';

// // const WhyGlamAura = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver(
// //       entries => {
// //         entries.forEach(entry => {
// //           if (entry.isIntersecting) {
// //             entry.target.classList.add('animate-fade-in-up');
// //             observer.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.1 }
// //     );

// //     document.querySelectorAll('.fade-section').forEach(el => {
// //       observer.observe(el);
// //     });

// //     const animateCounter = (id, end, duration) => {
// //       const el = document.getElementById(id);
// //       let start = 0;
// //       const range = end - start;
// //       const increment = end > start ? 1 : -1;
// //       const stepTime = Math.abs(Math.floor(duration / range));
// //       const timer = setInterval(() => {
// //         start += increment;
// //         el.innerText = start.toLocaleString();
// //         if (start === end) clearInterval(timer);
// //       }, stepTime);
// //     };

// //     const counterSection = document.getElementById('counters');
// //     const counterObserver = new IntersectionObserver(
// //       entries => {
// //         if (entries[0].isIntersecting) {
// //           animateCounter('counter1', 500, 2000);
// //           animateCounter('counter2', 250, 2000);
// //           animateCounter('counter3', 1000, 2000);
// //           animateCounter('counter4', 45, 2000);
// //           counterObserver.unobserve(counterSection);
// //         }
// //       },
// //       { threshold: 0.3 }
// //     );

// //     if (counterSection) counterObserver.observe(counterSection);
// //   }, []);

// //   return (
// //     <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
// //       <div className="decor-line-vertical"></div>
// //       <div className="decor-line-horizontal"></div>

// //       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
// //         {/* Left */}
// //         <div className="w-full lg:w-2/5 space-y-6 fade-section">
// //           <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Why <span className="shimmer-text">GlamAura</span>?
// //           </h1>
// //           <p className="text-gray-300">
// //             Discover how GlamAura simplifies fashion. From personalized outfit suggestions to innovative AI tools and a dedicated feedback space — we make styling smart, easy, and enjoyable.
// //           </p>
// //         </div>

// //         {/* Right - Triangle Cards */}
// //         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {[{
// //               title: 'Style Suggestion Form',
// //               desc: 'Fill out a short form and receive AI-curated outfit suggestions that suit your unique preferences.',
// //               icon: '📝',
// //             },
// //             {
// //               title: 'AI-Powered Fashion Tools',
// //               desc: 'Access advanced tools that analyze trends, suggest colors, and create intelligent fashion recommendations.',
// //               icon: '🤖',
// //             },
// //             {
// //               title: 'Feedback & Reviews',
// //               desc: 'See what others think and leave your own feedback to help us improve your experience.',
// //               icon: '💬',
// //             }
// //           ].map((item, i) => (
// //             <div key={i} className="card-border triangle-card p-6 fade-section transition hover:scale-105">
// //               <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
// //                 <span className="text-2xl">{item.icon}</span>
// //               </div>
// //               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
// //               <p className="text-gray-400">{item.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Counters */}
// //       <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
// //         {[
// //           ['Happy Clients', 'counter1'],
// //           ['Fashion Brands', 'counter2'],
// //           ['Style Matches', 'counter3'],
// //           ['Countries', 'counter4'],
// //         ].map(([label, id]) => (
// //           <div key={id}>
// //             <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
// //             <p className="text-gray-400 mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default WhyGlamAura;


// import React, { useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './WhyGlamAura.css';

// const WhyGlamAura = () => {
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       entries => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-fade-in-up');
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     document.querySelectorAll('.fade-section').forEach(el => {
//       observer.observe(el);
//     });

//     const animateCounter = (id, end, duration) => {
//       const el = document.getElementById(id);
//       let start = 0;
//       const range = end - start;
//       const increment = end > start ? 1 : -1;
//       const stepTime = Math.abs(Math.floor(duration / range));
//       const timer = setInterval(() => {
//         start += increment;
//         el.innerText = start.toLocaleString();
//         if (start === end) clearInterval(timer);
//       }, stepTime);
//     };

//     const counterSection = document.getElementById('counters');
//     const counterObserver = new IntersectionObserver(
//       entries => {
//         if (entries[0].isIntersecting) {
//           animateCounter('counter1', 500, 2000);
//           animateCounter('counter2', 250, 2000);
//           animateCounter('counter3', 1000, 2000);
//           animateCounter('counter4', 45, 2000);
//           counterObserver.unobserve(counterSection);
//         }
//       },
//       { threshold: 0.3 }
//     );

//     if (counterSection) counterObserver.observe(counterSection);
//   }, []);

//   return (
//     <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
//       <div className="decor-line-vertical"></div>
//       <div className="decor-line-horizontal"></div>

//       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
//         {/* Left */}
//         <div className="w-full lg:w-2/5 space-y-6 fade-section">
//           <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//             Why <span className="shimmer-text">GlamAura</span>?
//           </h1>
//           <p className="text-gray-300">
//             Discover how GlamAura simplifies fashion. From personalized outfit suggestions to innovative AI tools and a dedicated feedback space — we make styling smart, easy, and enjoyable.
//           </p>
//         </div>

//         {/* Right - Triangle Cards */}
//         <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
//           {[
//             {
//               title: 'Style Suggestion Form',
//               desc: 'Fill out a short form and receive AI-curated outfit suggestions that suit your unique preferences.',
//               icon: '📝',
//             },
//             {
//               title: 'AI-Powered Fashion Tools',
//               desc: 'Access advanced tools that analyze trends, suggest colors, and create intelligent fashion recommendations.',
//               icon: '🤖',
//             },
//             {
//               title: 'Feedback & Reviews',
//               desc: 'See what others think and leave your own feedback to help us improve your experience.',
//               icon: '💬',
//             }
//           ].map((item, i) => (
//             <div key={i} className="card-border triangle-card p-6 fade-section">
//               <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
//                 <span className="text-2xl">{item.icon}</span>
//               </div>
//               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
//               <p className="text-gray-400">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Counters */}
//       <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
//         {[
//           ['Happy Clients', 'counter1'],
//           ['Fashion Brands', 'counter2'],
//           ['Style Matches', 'counter3'],
//           ['Countries', 'counter4'],
//         ].map(([label, id]) => (
//           <div key={id}>
//             <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
//             <p className="text-gray-400 mt-1">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default WhyGlamAura;


import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './WhyGlamAura.css';

const WhyGlamAura = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-section').forEach(el => {
      observer.observe(el);
    });

    const animateCounter = (id, end, duration) => {
      const el = document.getElementById(id);
      let start = 0;
      const range = end - start;
      const increment = end > start ? 1 : -1;
      const stepTime = Math.abs(Math.floor(duration / range));
      const timer = setInterval(() => {
        start += increment;
        el.innerText = start.toLocaleString();
        if (start === end) clearInterval(timer);
      }, stepTime);
    };

    const counterSection = document.getElementById('counters');
    const counterObserver = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          animateCounter('counter1', 500, 2000);
          animateCounter('counter2', 250, 2000);
          animateCounter('counter3', 1000, 2000);
          animateCounter('counter4', 45, 2000);
          counterObserver.unobserve(counterSection);
        }
      },
      { threshold: 0.3 }
    );

    if (counterSection) counterObserver.observe(counterSection);
  }, []);

  return (
    <div className="why-glamaura-section relative py-16 px-4 sm:px-6 lg:px-12 text-white">
      <div className="decor-line-vertical"></div>
      <div className="decor-line-horizontal"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        {/* Left Section */}
        <div className="w-full lg:w-2/5 space-y-6 fade-section">
          <h2 className="text-glam-gold tracking-widest text-sm uppercase">Experience Excellence</h2>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Why <span className="shimmer-text">GlamAura</span>?
          </h1>
          <p className="text-gray-300">
            Discover how GlamAura simplifies fashion. From personalized outfit suggestions to innovative AI tools and a dedicated feedback space — we make styling smart, easy, and enjoyable.
          </p>
        </div>

        {/* Right Section - Cards */}
        <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Style Suggestion Form',
              desc: 'Fill out a short form and receive AI-curated outfit suggestions that suit your unique preferences.',
              icon: '📝',
            },
            {
              title: 'AI-Powered Fashion Tools',
              desc: 'Access advanced tools that analyze trends, suggest colors, and create intelligent fashion recommendations.',
              icon: '🤖',
            },
            {
              title: 'Feedback & Reviews',
              desc: 'See what others think and leave your own feedback to help us improve your experience.',
              icon: '💬',
            }
          ].map((item, i) => (
            <div key={i} className="card-border shimmer-hover-card p-6 fade-section transition-transform duration-300">
              <div className="icon-container w-14 h-14 flex items-center justify-center mb-4">
                <span className="text-2xl">{item.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Counter Section */}
      <div id="counters" className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center fade-section">
        {[
          ['Happy Clients', 'counter1'],
          ['Fashion Brands', 'counter2'],
          ['Style Matches', 'counter3'],
          ['Countries', 'counter4'],
        ].map(([label, id]) => (
          <div key={id}>
            <div className="text-4xl font-bold shimmer-text" id={id}>0</div>
            <p className="text-gray-400 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyGlamAura;

