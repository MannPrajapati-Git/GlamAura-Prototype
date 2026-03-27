// import React, { useEffect, useRef } from 'react';
// import './FitFinderCard.css';

// const tools = [
//   {
//     icon: "👤",
//     title: "Body Shape Analyzer",
//     desc: "Discover your unique body proportions for perfect fits.",
//   },
//   {
//     icon: "🎨",
//     title: "Skintone Detector",
//     desc: "Find your perfect color palette that complements you.",
//   },
//   {
//     icon: "👗",
//     title: "Style Matcher",
//     desc: "Curated outfits based on your personal style profile.",
//   },
//   {
//     icon: "✨",
//     title: "FaceShape Finder",
//     desc: "Use your camera to instantly detect your face shape and unlock personalized styling tips.",
//   },
// ];

// const FitFinderCard = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-in');
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const cards = containerRef.current?.querySelectorAll('.tool-card') || [];
//     cards.forEach((card) => observer.observe(card));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="fitfinder-wrapper">
//       {/* Banner Section */}
//       <div className="fitfinder-banner">
//         <h1>FitFinder – Your AI Fitness Stylist</h1>
//         <p>Discover your perfect fitness match with AI-powered tools designed to analyze, match, and personalize your wellness journey.</p>
//       </div>

//       {/* Zigzag Cards */}
//       <div className="fitfinder-tools" ref={containerRef}>
//         {tools.map((tool, index) => (
//           <div className={`tool-card ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
//             <span className="tool-icon">{tool.icon}</span>
//             <h3 className="tool-title">{tool.title}</h3>
//             <p className="tool-description">{tool.desc}</p>
//             <button className="start-btn">Start Tool</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FitFinderCard;

// import React, { useEffect, useRef } from 'react';
// import './LookLenceCard.css';

// const tools = [
//   {
//     icon: "👤",
//     title: "Body Shape Analyzer",
//     desc: "Discover your unique body proportions for perfect fits.",
//   },
//   {
//     icon: "🎨",
//     title: "Skintone Detector",
//     desc: "Find your perfect color palette that complements you.",
//   },
//   {
//     icon: "👗",
//     title: "Style Matcher",
//     desc: "Curated outfits based on your personal style profile.",
//   },
//   {
//     icon: "✨",
//     title: "FaceShape Finder",
//     desc: "Use your camera to instantly detect your face shape and unlock personalized styling tips.",
//   },
// ];

// const LookLenceCard = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-in');
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const cards = containerRef.current?.querySelectorAll('.tool-card') || [];
//     cards.forEach((card) => observer.observe(card));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="looklence-wrapper">
//       {/* Center Vertical Line */}
//       <div className="vertical-center-line"></div>

//       {/* Banner Section */}
//       <div className="looklence-banner">
//         <h1>LookLence – Your AI Fitness Stylist</h1>
//         <p>
//           Discover your perfect fitness match with AI-powered tools designed to analyze, match,
//           and personalize your wellness journey.
//         </p>
//       </div>

//       {/* Zigzag Tool Cards */}
//       <div className="looklence-tools" ref={containerRef}>
//         {tools.map((tool, index) => (
//           <div className={`tool-card ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
//             {/* Horizontal Line from center */}
//             <div className={`horizontal-connector ${index % 2 === 0 ? 'left-line' : 'right-line'}`}></div>

//             <span className="tool-icon">{tool.icon}</span>
//             <h3 className="tool-title">{tool.title}</h3>
//             <p className="tool-description">{tool.desc}</p>
//             <button className="start-btn">Start Tool</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LookLenceCard;


// LookLenceCard.jsx
import React, { useEffect, useRef } from 'react';
import './LookLenceCard.css';

const tools = [
  {
    icon: "👤",
    title: "Body Shape Analyzer",
    desc: "Discover your unique body proportions for perfect fits.",
  },
  {
    icon: "🎨",
    title: "Skintone Detector",
    desc: "Find your perfect color palette that complements you.",
  },
  {
    icon: "👗",
    title: "Style Matcher",
    desc: "Curated outfits based on your personal style profile.",
  },
  {
    icon: "✨",
    title: "FaceShape Finder",
    desc: "Use your camera to instantly detect your face shape and unlock personalized styling tips.",
  },
];

const LookLenceCard = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = containerRef.current?.querySelectorAll('.tool-card') || [];
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="looklence-wrapper">
      {/* Center Vertical Line */}
      <div className="vertical-center-line"></div>

      {/* Banner Section */}
      <div className="looklence-banner fade-in-up">
        <h1>LookLence – Your AI Fitness Stylist</h1>
        <p>
          Discover your perfect fitness match with AI-powered tools designed to analyze, match,
          and personalize your wellness journey.
        </p>
      </div>

      {/* Zigzag Tool Cards */}
      <div className="looklence-tools" ref={containerRef}>
        {tools.map((tool, index) => (
          <div
            className={`tool-card ${index % 2 === 0 ? 'left' : 'right'}`}
            key={index}
          >
            {/* Horizontal Line from center */}
            <div className={`horizontal-connector ${index % 2 === 0 ? 'left-line' : 'right-line'}`}></div>

            <span className="tool-icon">{tool.icon}</span>
            <h3 className="tool-title">{tool.title}</h3>
            <p className="tool-description">{tool.desc}</p>
            <button className="start-btn">Start Tool</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LookLenceCard;
