// import React from 'react';
// import './GoldenBackdrop.css';

// const GoldenBackdrop = () => {
//   return (
//     <div className="golden-backdrop">
//       <div className="sparkle" style={{ top: '10%', left: '20%' }}></div>
//       <div className="sparkle" style={{ top: '30%', right: '15%' }}></div>
//       <div className="sparkle" style={{ bottom: '25%', left: '25%' }}></div>
//       <div className="sparkle" style={{ bottom: '15%', right: '20%' }}></div>
//       <div className="sparkle" style={{ top: '60%', left: '50%' }}></div>
//     </div>
//   );
// };

// export default GoldenBackdrop;

// import React from 'react';
// import './GoldenBackdrop.css';

// const GoldenBackdrop = () => {
//   const sparkles = Array.from({ length: 20 });

//   return (
//     <div className="golden-backdrop">
//       {sparkles.map((_, index) => {
//         const top = Math.floor(Math.random() * 100);
//         const left = Math.floor(Math.random() * 100);
//         const delay = Math.random() * 3;

//         return (
//           <div
//             key={index}
//             className="sparkle"
//             style={{
//               top: `${top}%`,
//               left: `${left}%`,
//               animationDelay: `${delay}s`,
//             }}
//           />
//         );
//       })}
//     </div>
//   );
// };

// export default GoldenBackdrop;



import React from 'react';
import './GoldenBackdrop.css';

const GoldenBackdrop = () => {
  const sparkles = Array.from({ length: 55 });

  return (
    <div className="golden-backdrop">
      {sparkles.map((_, index) => {
        const top = Math.floor(Math.random() * 100);
        const left = Math.floor(Math.random() * 100);
        const delay = Math.random() * 3;
        const size = Math.floor(Math.random() * 4) + 3; // size between 3px to 6px

        return (
          <div
            key={index}
            className="sparkle"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
};

export default GoldenBackdrop;
