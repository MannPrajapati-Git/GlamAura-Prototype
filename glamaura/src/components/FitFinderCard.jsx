// // import React, { useState } from 'react';
// // import './FitFinderCard.css';

// // const FitFinderCard = () => {
// //   const [currentStep, setCurrentStep] = useState(1);

// //   const handleNext = () => {
// //     if (currentStep < 4) setCurrentStep(prev => prev + 1);
// //   };

// //   const handlePrev = () => {
// //     if (currentStep > 1) setCurrentStep(prev => prev - 1);
// //   };

// //   const renderStepClass = (step) =>
// //     `ffc-progress-step ${currentStep === step ? 'ffc-progress-step-active' : ''}`;

// //   const steps = [1, 2, 3, 4];

// //   const optionCard = (label) => (
// //     <div className="ffc-option-card" key={label}>{label}</div>
// //   );

// //   const visualCard = (label) => (
// //     <div className="ffc-visual-card" key={label}>{label}</div>
// //   );

// //   return (
// //     <div className="ffc-wrapper">
// //       <h1 className="ffc-main-title shimmer heading-font">GlamAura: FitFinder</h1>

// //       <div className="ffc-progress-tracker">
// //         {steps.map(step => (
// //           <div
// //             key={step}
// //             className={renderStepClass(step)}
// //             onClick={() => setCurrentStep(step)}
// //           >
// //             {step}
// //           </div>
// //         ))}
// //       </div>

// //       <div className="ffc-form-section">
// //         {currentStep === 1 && (
// //           <div className="ffc-form-card">
// //             <h2 className="ffc-section-title">1️⃣ My Basics</h2>
// //             <div className="ffc-form-field">
// //               <label>What is your age group?</label>
// //               <div className="ffc-option-grid">
// //                 {["Below 13", "13–17", "18–21", "22–30", "31–40", "41–50", "50+"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What is your height?</label>
// //               <div className="ffc-option-grid">
// //                 {["Below 4'10\"", "4'10\"–5'0\"", "5'1\"–5'3\"", "5'4\"–5'6\"", "5'7\"–5'9\"", "5'10\"–6'0\"", "6'1\"–6'3\"", "6'3\"+"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What kind of occasion are you dressing for?</label>
// //               <div className="ffc-option-grid">
// //                 {["Wedding", "Haldi", "Festivals", "Birthday Party", "Date", "Casual Outing", "Interview", "Office Event", "Family Function", "Vacation", "No Specific"].map(optionCard)}
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {currentStep === 2 && (
// //           <div className="ffc-form-card">
// //             <h2 className="ffc-section-title">2️⃣ My Features</h2>
// //             <div className="ffc-form-field">
// //               <label>What is your body shape?</label>
// //               <div className="ffc-option-grid">
// //                 {["Apple", "Pear", "Hourglass", "Triangle", "Rectangle"].map(visualCard)}
// //               </div>
// //               <button className="visit-btn">Go to /looklence</button>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What is your skin tone?</label>
// //               <div className="ffc-option-grid">
// //                 {["Fair", "Medium", "Dark", "Cool", "Warm", "Neutral"].map(visualCard)}
// //               </div>
// //               <button className="visit-btn">Go to /looklence</button>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What is your face shape?</label>
// //               <div className="ffc-option-grid">
// //                 {["Round", "Oval", "Square", "Heart", "Diamond", "Oblong"].map(visualCard)}
// //               </div>
// //               <button className="visit-btn">Go to /looklence</button>
// //             </div>
// //           </div>
// //         )}

// //         {currentStep === 3 && (
// //           <div className="ffc-form-card">
// //             <h2 className="ffc-section-title">3️⃣ My Style Zone</h2>
// //             <div className="ffc-form-field">
// //               <label>What kind of neckline do you prefer?</label>
// //               <div className="ffc-option-grid">
// //                 {["Round Neck", "V-Neck", "High Neck", "Scoop Neck", "Sweetheart", "Boat Neck", "Collared", "Off Shoulder", "Strapless", "Square Neck", "Turtle Neck", "Halter Neck", "Keyhole Neck", "Asymmetrical"].map(visualCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What bottom wear do you prefer?</label>
// //               <div className="ffc-option-grid">
// //                 {["Jeans", "Skirt", "Trousers", "Shorts", "Traditional", "Other"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>What is your clothing style?</label>
// //               <div className="ffc-option-grid">
// //                 {["Casual", "Minimalist", "Streetwear", "Traditional", "Indo-Western", "Modern", "Sporty", "Classy", "Trendy", "Ethnic", "Glamorous", "Bold", "Bohemian", "Tomboy", "Vintage", "Clean Girl Aesthetic", "Elegant", "Arlog", "Grunge", "Cottagecore"].map(visualCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>How much do you care about comfort?</label>
// //               <input type="range" min="1" max="5" className="ffc-slider" />
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Do you prefer tight or loose fit outfits?</label>
// //               <div className="ffc-option-grid">
// //                 {["Tight Fit", "Loose Fit", "Oversized", "Baggy Style", "Mix of Both"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Are you comfortable wearing crop tops?</label>
// //               <div className="ffc-option-grid">
// //                 {["Yes", "No", "Sometimes"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Any fashion preferences or limitations?</label>
// //               <div className="ffc-option-grid">
// //                 {["No sleeveless", "Avoid short clothes", "Avoid deep neck", "Modest only", "Avoid backless", "Other"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Do you prefer backless outfits?</label>
// //               <div className="ffc-option-grid">
// //                 {["Yes", "No", "Anything"].map(optionCard)}
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {currentStep === 4 && (
// //           <div className="ffc-form-card">
// //             <h2 className="ffc-section-title">4️⃣ My Add-ons & Mood</h2>
// //             <div className="ffc-form-field">
// //               <label>Which accessories do you use often?</label>
// //               <div className="ffc-option-grid">
// //                 {["Heavy Accessories", "Minimal Accessories", "No Accessories"].map(optionCard)}
// //               </div>
// //               <div className="ffc-visual-grid">
// //                 {["Earrings", "Necklaces", "Rings", "Belts", "Bracelets", "Handbags", "Clutches", "Sunglasses", "Watches", "Hats/Caps", "Hair Accessories", "Scarves", "Anklets"].map(visualCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Which footwear do you like most?</label>
// //               <div className="ffc-option-grid">
// //                 {["Sneakers", "Flats", "Heels", "Loafers", "Boots", "Sandals", "Sliders", "Formal Shoes", "Ethnic Footwear", "Sport Shoes", "Platforms"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>How is the current weather in your area?</label>
// //               <div className="ffc-option-grid">
// //                 {["Summer", "Rainy", "Winter", "Spring", "Dry", "Snowy", "Doesn’t Matter"].map(optionCard)}
// //               </div>
// //             </div>
// //             <div className="ffc-form-field">
// //               <label>Any personal mood or condition you want to dress for?</label>
// //               <div className="ffc-option-grid">
// //                 {["On Periods", "Feeling Confident", "Feeling Low", "Looking for Attention", "Want Simplicity Today", "Feeling Lazy", "Romantic Mood", "Bold & Glamorous", "Surprised", "Nothing Specific", "Other"].map(optionCard)}
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         <div className="ffc-navigation-btns">
// //           {currentStep > 1 && <button onClick={handlePrev} className="ffc-nav-btn">Previous</button>}
// //           {currentStep < 4 && <button onClick={handleNext} className="ffc-nav-btn golden-glow">Next</button>}
// //           {currentStep === 4 && <button className="ffc-nav-btn golden-glow">Submit</button>}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default FitFinderCard;



// import React, { useState } from 'react';
// import './FitFinderCard.css';

// const FitFinderCard = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [answers, setAnswers] = useState({});

//   const handleNext = () => {
//     if (currentStep < 4) setCurrentStep(prev => prev + 1);
//   };

//   const handlePrev = () => {
//     if (currentStep > 1) setCurrentStep(prev => prev - 1);
//   };

//   const renderStepClass = (step) =>
//     `ffc-progress-step ${currentStep === step ? 'ffc-progress-step-active' : ''}`;

//   const handleSelect = (questionKey, value, multi = false) => {
//     setAnswers(prev => {
//       if (multi) {
//         const prevValues = prev[questionKey] || [];
//         return {
//           ...prev,
//           [questionKey]: prevValues.includes(value)
//             ? prevValues.filter(v => v !== value)
//             : [...prevValues, value],
//         };
//       }
//       return { ...prev, [questionKey]: value };
//     });
//   };

//   const isSelected = (questionKey, value) => {
//     const current = answers[questionKey];
//     return Array.isArray(current) ? current.includes(value) : current === value;
//   };

//   const optionCard = (questionKey, label, multi = false) => (
//     <div
//       className={`ffc-option-card ${isSelected(questionKey, label) ? 'selected' : ''}`}
//       key={label}
//       onClick={() => handleSelect(questionKey, label, multi)}
//     >
//       {label}
//     </div>
//   );

//   const visualCard = (questionKey, label, multi = false) => (
//     <div
//       className={`ffc-visual-card ${isSelected(questionKey, label) ? 'selected' : ''}`}
//       key={label}
//       onClick={() => handleSelect(questionKey, label, multi)}
//     >
//       {label}
//     </div>
//   );

//   const steps = [1, 2, 3, 4];

//   return (
//     <div className="ffc-wrapper">
//       <h1 className="ffc-main-title shimmer heading-font">GlamAura: FitFinder</h1>

//       <div className="ffc-progress-tracker">
//         {steps.map(step => (
//           <div
//             key={step}
//             className={renderStepClass(step)}
//             onClick={() => setCurrentStep(step)}
//           >
//             {step}
//           </div>
//         ))}
//       </div>

//       <div className="ffc-form-section">
//         {currentStep === 1 && (
//           <div className="ffc-form-card">
//             <h2 className="ffc-section-title">1️⃣ My Basics</h2>
//             <div className="ffc-form-field">
//               <label>What is your age group?</label>
//               <div className="ffc-option-grid">
//                 {["Below 13", "13–17", "18–21", "22–30", "31–40", "41–50", "50+"].map(label => optionCard('age', label))}
//               </div>
//             </div>
//             <div className="ffc-form-field">
//               <label>What is your height?</label>
//               <div className="ffc-option-grid">
//                 {["Below 4'10\"", "4'10\"–5'0\"", "5'1\"–5'3\"", "5'4\"–5'6\"", "5'7\"–5'9\"", "5'10\"–6'0\"", "6'1\"–6'3\"", "6'3\"+"].map(label => optionCard('height', label))}
//               </div>
//             </div>
//             <div className="ffc-form-field">
//               <label>What kind of occasion are you dressing for?</label>
//               <div className="ffc-option-grid">
//                 {["Wedding", "Haldi", "Festivals", "Birthday Party", "Date", "Casual Outing", "Interview", "Office Event", "Family Function", "Vacation", "No Specific"].map(label => optionCard('occasion', label))}
//               </div>
//             </div>
//           </div>
//         )}

//         {currentStep === 2 && (
//           <div className="ffc-form-card">
//             <h2 className="ffc-section-title">2️⃣ My Features</h2>
//             <div className="ffc-form-field">
//               <label>What is your body shape?</label>
//               <div className="ffc-option-grid">
//                 {["Apple", "Pear", "Hourglass", "Triangle", "Rectangle"].map(label => visualCard('bodyShape', label))}
//               </div>
//               <button className="visit-btn">Go to /looklence</button>
//             </div>
//             <div className="ffc-form-field">
//               <label>What is your skin tone?</label>
//               <div className="ffc-option-grid">
//                 {["Fair", "Medium", "Dark", "Cool", "Warm", "Neutral"].map(label => visualCard('skinTone', label))}
//               </div>
//               <button className="visit-btn">Go to /looklence</button>
//             </div>
//             <div className="ffc-form-field">
//               <label>What is your face shape?</label>
//               <div className="ffc-option-grid">
//                 {["Round", "Oval", "Square", "Heart", "Diamond", "Oblong"].map(label => visualCard('faceShape', label))}
//               </div>
//               <button className="visit-btn">Go to /looklence</button>
//             </div>
//           </div>
//         )}

//         {/* STEP 3 & 4 code continues unchanged below */}

//         <div className="ffc-navigation-btns">
//           {currentStep > 1 && <button onClick={handlePrev} className="ffc-nav-btn">Previous</button>}
//           {currentStep < 4 && <button onClick={handleNext} className="ffc-nav-btn golden-glow">Next</button>}
//           {currentStep === 4 && <button className="ffc-nav-btn golden-glow" onClick={() => console.log(answers)}>Submit</button>}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FitFinderCard;


import React, { useState, useEffect } from 'react';
import './FitFinderCard.css';
import { useNavigate } from 'react-router-dom';


const FitFinderCard = () => {
    const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    comfort: 3
  });
  const [isDragging, setIsDragging] = useState(false);
  const [currentSlider, setCurrentSlider] = useState(null);

  // Create floating particles
  useEffect(() => {
    const particlesContainer = document.getElementById('particles');
    const interval = setInterval(() => {
      const particle = document.createElement('div');
      particle.className = 'fit-finder-card__particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = Math.random() * 6 + 2 + 'px';
      particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
      particlesContainer.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 6000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Handle option selection
  const handleOptionSelect = (name, value, isMultiSelect = false) => {
    if (isMultiSelect) {
      const currentValues = formData[name] || [];
      const newValues = currentValues.includes(value) 
        ? currentValues.filter(item => item !== value)
        : [...currentValues, value];
      
      setFormData(prev => ({
        ...prev,
        [name]: newValues
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle slider interaction
  const handleSliderMouseDown = (e) => {
    if (e.target.classList.contains('fit-finder-card__slider-thumb')) {
      setIsDragging(true);
      setCurrentSlider(e.target.parentElement);
      e.preventDefault();
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging && currentSlider) {
        updateSlider(e.clientX);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setCurrentSlider(null);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, currentSlider]);

  const updateSlider = (clientX) => {
    const rect = currentSlider.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    const value = Math.round((percentage / 100) * 4) + 1; // 1-5 scale
    
    setFormData(prev => ({
      ...prev,
      comfort: value
    }));
  };

  const handleSliderClick = (e) => {
    if (e.target.classList.contains('fit-finder-card__slider-container') && !isDragging) {
      const slider = e.target;
      const rect = slider.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = (x / rect.width) * 100;
      const value = Math.round((percentage / 100) * 4) + 1;
      
      setFormData(prev => ({
        ...prev,
        comfort: value
      }));
    }
  };

  // Navigation
  const validateCurrentStep = () => {
    const requiredFields = {
      1: ['age', 'height', 'occasion'],
      2: ['body-shape', 'skin-tone', 'face-shape'],
      3: [],
      4: []
    };
    
    const required = requiredFields[currentStep] || [];
    for (let field of required) {
      if (!formData[field]) {
        const fieldName = field.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        showNotification(`Please select your ${fieldName}`, 'error');
        return false;
      }
    }
    return true;
  };

  const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `fit-finder-card__notification ${
      type === 'error' ? 'fit-finder-card__notification--error' : 'fit-finder-card__notification--success'
    }`;
    notification.textContent = message;
    notification.style.transform = 'translateX(100%)';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => notification.remove(), 500);
    }, 3000);
  };

  const nextStep = () => {
    if (currentStep < 4 && validateCurrentStep()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const submitForm = () => {
    const submitBtn = document.querySelector('.fit-finder-card__submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="fit-finder-card__loading-spinner"></span> Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      showNotification('Profile submitted successfully!', 'success');
      
      // Move to success section
      setCurrentStep(5);
      
      // Reset button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 2000);
  };

  const isSelected = (name, value) => {
    if (Array.isArray(formData[name])) {
      return formData[name]?.includes(value);
    }
    return formData[name] === value;
  };

  return (
    <div className="fit-finder-card__container">
      {/* Floating particles */}
      <div className="fit-finder-card__floating-particles" id="particles"></div>

      {/* Header */}
      <div className="fit-finder-card__header">
        <h1 className="fit-finder-card__main-title fit-finder-card__heading-font fit-finder-card__title-gradient">
          ✨ GlamAura: FitFinder
        </h1>
        <p className="fit-finder-card__subtitle shimmer">Your Personalized Style Profiler</p>
        <div className="fit-finder-card__description-container">
          <p className="fit-finder-card__description">Welcome to FitFinder – a tailored style discovery journey designed to understand your fashion preferences, physical features, and current mood so we can deliver outfit recommendations that celebrate the real you.</p>
          <p className="fit-finder-card__cta shimmer">Let's begin 👗💫</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="fit-finder-card__progress-container">
        <div className="fit-finder-card__progress-steps">
          {[1, 2, 3, 4].map(step => (
            <React.Fragment key={step}>
              <div 
                className={`fit-finder-card__progress-step ${currentStep >= step ? 'fit-finder-card__progress-step--active' : ''}`}
                data-step={step}
              >
                {step}
              </div>
              {step < 4 && (
                <div 
                  className={`fit-finder-card__progress-line ${currentStep > step ? 'fit-finder-card__progress-line--active' : ''}`}
                  id={`line-${step}`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="fit-finder-card__progress-labels">
          <span>My Basics</span>
          <span>My Features</span>
          <span>My Style Zone</span>
          <span>My Add-ons & Mood</span>
        </div>
      </div>

      {/* Section 1: My Basics */}
      <div className={`fit-finder-card__section ${currentStep === 1 ? 'fit-finder-card__section--active' : ''}`} id="section-1">
        <h2 className="fit-finder-card__section-title fit-finder-card__heading-font fit-finder-card__title-gradient">🟨 1️⃣ My Basics</h2>
        
        {/* Age Group */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">1. What is your age group? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'below-13', label: 'Below 13' },
              { value: '13-17', label: '13 – 17' },
              { value: '18-21', label: '18 – 21' },
              { value: '22-30', label: '22 – 30' },
              { value: '31-40', label: '31 – 40' },
              { value: '41-50', label: '41 – 50' },
              { value: '50+', label: '50+' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('age', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('age', option.value)}
                data-name="age"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>

        {/* Height */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">2. What is your height? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'below-4-10', label: 'Below 4\'10"' },
              { value: '4-10-5-0', label: '4\'10" – 5\'0"' },
              { value: '5-1-5-3', label: '5\'1" – 5\'3"' },
              { value: '5-4-5-6', label: '5\'4" – 5\'6"' },
              { value: '5-7-5-9', label: '5\'7" – 5\'9"' },
              { value: '5-10-6-0', label: '5\'10" – 6\'0"' },
              { value: '6-1-6-3', label: '6\'1" – 6\'3"' },
              { value: '6-3+', label: '6\'3"+' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('height', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('height', option.value)}
                data-name="height"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>

        {/* Occasion */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">3. What kind of occasion are you dressing for? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'wedding', label: 'Wedding' },
              { value: 'haldi', label: 'Haldi' },
              { value: 'festivals', label: 'Festivals' },
              { value: 'birthday', label: 'Birthday Party' },
              { value: 'date', label: 'Date' },
              { value: 'casual', label: 'Casual Outing' },
              { value: 'interview', label: 'Interview' },
              { value: 'office', label: 'Office Event' },
              { value: 'family', label: 'Family Function' },
              { value: 'vacation', label: 'Vacation' },
              { value: 'no-specific', label: 'No Specific' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('occasion', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('occasion', option.value)}
                data-name="occasion"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>

        <div className="fit-finder-card__navigation">
          <button 
            className="fit-finder-card__next-btn fit-finder-card__golden-glow"
            onClick={nextStep}
          >
            Next ➡️
          </button>
        </div>
      </div>

      {/* Section 2: My Features */}
      <div className={`fit-finder-card__section ${currentStep === 2 ? 'fit-finder-card__section--active' : ''}`} id="section-2">
        <h2 className="fit-finder-card__section-title fit-finder-card__heading-font fit-finder-card__title-gradient">🟦 2️⃣ My Features</h2>
        
        {/* Body Shape */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">4. What is your body shape? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'apple', label: 'Apple' },
              { value: 'pear', label: 'Pear' },
              { value: 'hourglass', label: 'Hourglass' },
              { value: 'triangle', label: 'Triangle' },
              { value: 'rectangle', label: 'Rectangle' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('body-shape', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('body-shape', option.value)}
                data-name="body-shape"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__visual-guide">
            <p>📍 Visual Guide Placeholder</p>
          </div>
          <div className="fit-finder-card__cta-container">
            <button onClick={() => navigate('/looklence')} className="fit-finder-card__visit-btn">🔁 Visit /looklence to identify your shape</button>
          </div>
        </div>

        {/* Skin Tone */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">5. What is your skin tone? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'fair', label: 'Fair' },
              { value: 'medium', label: 'Medium' },
              { value: 'dark', label: 'Dark' },
              { value: 'cool', label: 'Cool' },
              { value: 'warm', label: 'Warm' },
              { value: 'neutral', label: 'Neutral' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('skin-tone', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('skin-tone', option.value)}
                data-name="skin-tone"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__visual-guide">
            <p>📍 Skin Tone Chart Placeholder</p>
          </div>
          <div className="fit-finder-card__cta-container">
            <button onClick={() => navigate('/looklence')} className="fit-finder-card__visit-btn">🔁 Visit /looklence for skin tone help</button>
          </div>
        </div>

        {/* Face Shape */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">6. What is your face shape? <span className="fit-finder-card__required">*</span></label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'round', label: 'Round' },
              { value: 'oval', label: 'Oval' },
              { value: 'square', label: 'Square' },
              { value: 'heart', label: 'Heart' },
              { value: 'diamond', label: 'Diamond' },
              { value: 'oblong', label: 'Oblong' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('face-shape', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('face-shape', option.value)}
                data-name="face-shape"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__visual-guide">
            <p>📍 Face Shape Image Placeholder</p>
          </div>
          <div className="fit-finder-card__cta-container">
            <button onClick={() => navigate('/looklence')} className="fit-finder-card__visit-btn">🔁 Visit /looklence for face shape help</button>
          </div>
        </div>

        <div className="fit-finder-card__navigation">
          <button 
            className="fit-finder-card__prev-btn fit-finder-card__golden-glow"
            onClick={prevStep}
          >
            ⬅️ Previous
          </button>
          <button 
            className="fit-finder-card__next-btn fit-finder-card__golden-glow"
            onClick={nextStep}
          >
            Next ➡️
          </button>
        </div>
      </div>

      {/* Section 3: My Style Zone */}
      <div className={`fit-finder-card__section ${currentStep === 3 ? 'fit-finder-card__section--active' : ''}`} id="section-3">
        <h2 className="fit-finder-card__section-title fit-finder-card__heading-font fit-finder-card__title-gradient">🟩 3️⃣ My Style Zone</h2>
        
        {/* Neckline Preference */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">7. What kind of neckline do you prefer?</label>
          <div className="fit-finder-card__visual-grid">
            {[
              { value: 'round', emoji: '👔' },
              { value: 'v-neck', emoji: '📐' },
              { value: 'high', emoji: '🏔️' },
              { value: 'scoop', emoji: '🥄' },
              { value: 'sweetheart', emoji: '💖' },
              { value: 'boat', emoji: '⛵' },
              { value: 'collared', emoji: '👔' },
              { value: 'off-shoulder', emoji: '👗' },
              { value: 'strapless', emoji: '🎀' },
              { value: 'square', emoji: '⬜' },
              { value: 'turtle', emoji: '🐢' },
              { value: 'halter', emoji: '🎪' },
              { value: 'keyhole', emoji: '🔑' },
              { value: 'asymmetrical', emoji: '⚡' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__visual-card ${isSelected('neckline', option.value) ? 'fit-finder-card__visual-card--selected' : ''}`}
                onClick={() => handleOptionSelect('neckline', option.value)}
                data-name="neckline"
                data-value={option.value}
              >
                {option.emoji}
              </div>
            ))}
          </div>
          <p className="fit-finder-card__visual-guide-text">📍 Image Grid – Neckline Visuals (No Names)</p>
        </div>

        {/* Bottom Wear */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">8. What bottom wear do you prefer?</label>
          <div className="fit-finder-card__visual-grid">
            {[
              { value: 'jeans', emoji: '👖' },
              { value: 'skirt', emoji: '👗' },
              { value: 'trousers', emoji: '👔' },
              { value: 'shorts', emoji: '🩳' },
              { value: 'traditional', emoji: '🥻' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__visual-card ${isSelected('bottom-wear', option.value) ? 'fit-finder-card__visual-card--selected' : ''}`}
                onClick={() => handleOptionSelect('bottom-wear', option.value)}
                data-name="bottom-wear"
                data-value={option.value}
              >
                {option.emoji}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__other-input">
            <label className="fit-finder-card__other-label">Other:</label>
            <input 
              type="text" 
              className="fit-finder-card__text-input"
              placeholder="Specify other bottom wear..."
            />
          </div>
          <p className="fit-finder-card__visual-guide-text">📍 Visual Grid – Bottom Wear (No Names)</p>
        </div>

        {/* Clothing Style */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">9. What is your clothing style?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'casual', emoji: '👕', label: 'Casual' },
              { value: 'minimalist', emoji: '⚪', label: 'Minimalist' },
              { value: 'streetwear', emoji: '🏙️', label: 'Streetwear' },
              { value: 'traditional', emoji: '🥻', label: 'Traditional' },
              { value: 'indo-western', emoji: '👘', label: 'Indo-Western' },
              { value: 'modern', emoji: '✨', label: 'Modern' },
              { value: 'sporty', emoji: '⚽', label: 'Sporty' },
              { value: 'classy', emoji: '💎', label: 'Classy' },
              { value: 'trendy', emoji: '🔥', label: 'Trendy' },
              { value: 'ethnic', emoji: '🪔', label: 'Ethnic' },
              { value: 'glamorous', emoji: '💫', label: 'Glamorous' },
              { value: 'bold', emoji: '🔴', label: 'Bold' },
              { value: 'bohemian', emoji: '🌸', label: 'Bohemian' },
              { value: 'tomboy', emoji: '👦', label: 'Tomboy' },
              { value: 'vintage', emoji: '📻', label: 'Vintage' },
              { value: 'clean-girl', emoji: '🧼', label: 'Clean Girl Aesthetic' },
              { value: 'elegant', emoji: '👑', label: 'Elegant' },
              { value: 'arlog', emoji: '🎨', label: 'Arlog' },
              { value: 'grunge', emoji: '🖤', label: 'Grunge' },
              { value: 'cottagecore', emoji: '🌻', label: 'Cottagecore' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('clothing-style', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('clothing-style', option.value)}
                data-name="clothing-style"
                data-value={option.value}
              >
                <div className="fit-finder-card__option-emoji">{option.emoji}</div>
                <div>{option.label}</div>
              </div>
            ))}
          </div>
          <p className="fit-finder-card__visual-guide-text">📍 Visual Cards – Style Name with Image</p>
        </div>

        {/* Comfort Level */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">10. How much do you care about comfort?</label>
          <div 
            className="fit-finder-card__slider-container"
            onClick={handleSliderClick}
            onMouseDown={handleSliderMouseDown}
          >
            <div 
              className="fit-finder-card__slider-track" 
              style={{ width: `${(formData.comfort / 5) * 100}%` }}
            ></div>
            <div 
              className="fit-finder-card__slider-thumb" 
              style={{ left: `calc(${(formData.comfort / 5) * 100}% - 16px)` }}
              data-value={formData.comfort}
            ></div>
          </div>
          <div className="fit-finder-card__slider-labels">
            <span>1 = Only Looks Matter</span>
            <span>3 = Balanced</span>
            <span>5 = Only Comfort Matters</span>
          </div>
        </div>

        {/* Fit Preference */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">11. Do you prefer tight or loose fit outfits?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'tight', label: 'Tight Fit' },
              { value: 'loose', label: 'Loose Fit' },
              { value: 'oversized', label: 'Oversized' },
              { value: 'baggy', label: 'Baggy Style' },
              { value: 'mix', label: 'Mix of Both' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('fit', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('fit', option.value)}
                data-name="fit"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>

        {/* Crop Tops */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">12. Are you comfortable wearing crop tops?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' },
              { value: 'sometimes', label: 'Sometimes' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('crop-tops', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('crop-tops', option.value)}
                data-name="crop-tops"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__visual-toggle">
            <div className="fit-finder-card__visual-yes">
              <div className="fit-finder-card__visual-emoji">✅</div>
              <div className="fit-finder-card__visual-label">Yes Visual</div>
            </div>
            <div className="fit-finder-card__visual-no">
              <div className="fit-finder-card__visual-emoji">❌</div>
              <div className="fit-finder-card__visual-label">No Visual</div>
            </div>
          </div>
          <p className="fit-finder-card__visual-guide-text">📍 Two-Image Toggle: "Yes" vs "No" Visual</p>
        </div>

        {/* Fashion Preferences */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">13. Any fashion preferences or limitations?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'no-sleeveless', label: 'No sleeveless' },
              { value: 'avoid-short', label: 'Avoid short clothes' },
              { value: 'avoid-deep-neck', label: 'Avoid deep neck' },
              { value: 'modest-only', label: 'Modest only' },
              { value: 'avoid-backless', label: 'Avoid backless' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('limitations', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('limitations', option.value, true)}
                data-name="limitations"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
          <div className="fit-finder-card__other-input">
            <label className="fit-finder-card__other-label">Other:</label>
            <input 
              type="text" 
              className="fit-finder-card__text-input"
              placeholder="Specify other limitations..."
            />
          </div>
        </div>

        {/* Backless Preference */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">14. Do you prefer backless outfits?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' },
              { value: 'anything', label: 'Anything' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('backless', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('backless', option.value)}
                data-name="backless"
                data-value={option.value}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>

        <div className="fit-finder-card__navigation">
          <button 
            className="fit-finder-card__prev-btn fit-finder-card__golden-glow"
            onClick={prevStep}
          >
            ⬅️ Previous
          </button>
          <button 
            className="fit-finder-card__next-btn fit-finder-card__golden-glow"
            onClick={nextStep}
          >
            Next ➡️
          </button>
        </div>
      </div>

      {/* Section 4: My Add-ons & Mood */}
      <div className={`fit-finder-card__section ${currentStep === 4 ? 'fit-finder-card__section--active' : ''}`} id="section-4">
        <h2 className="fit-finder-card__section-title fit-finder-card__heading-font fit-finder-card__title-gradient">🟪 4️⃣ My Add-ons & Mood</h2>
        
        {/* Accessories */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">15. Which accessories do you use often?</label>
          <div className="fit-finder-card__form-subsection">
            <p className="fit-finder-card__subsection-label">Accessory Type (Single-Select):</p>
            <div className="fit-finder-card__option-grid">
              {[
                { value: 'heavy', label: 'Heavy Accessories' },
                { value: 'minimal', label: 'Minimal Accessories' },
                { value: 'none', label: 'No Accessories' }
              ].map(option => (
                <div 
                  key={option.value}
                  className={`fit-finder-card__option-card ${isSelected('accessory-type', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                  onClick={() => handleOptionSelect('accessory-type', option.value)}
                  data-name="accessory-type"
                  data-value={option.value}
                >
                  {option.label}
                </div>
              ))}
            </div>
          </div>
          <div className="fit-finder-card__form-subsection">
            <p className="fit-finder-card__subsection-label">Visual Accessory Grid (Multi-Select):</p>
            <div className="fit-finder-card__visual-grid">
              {[
                { value: 'earrings', emoji: '👂' },
                { value: 'necklaces', emoji: '📿' },
                { value: 'rings', emoji: '💍' },
                { value: 'belts', emoji: '👔' },
                { value: 'bracelets', emoji: '⌚' },
                { value: 'handbags', emoji: '👜' },
                { value: 'clutches', emoji: '👛' },
                { value: 'sunglasses', emoji: '🕶️' },
                { value: 'watches', emoji: '⌚' },
                { value: 'hats', emoji: '🎩' },
                { value: 'hair-accessories', emoji: '🎀' },
                { value: 'scarves', emoji: '🧣' },
                { value: 'anklets', emoji: '🦶' }
              ].map(option => (
                <div 
                  key={option.value}
                  className={`fit-finder-card__visual-card ${isSelected('accessories', option.value) ? 'fit-finder-card__visual-card--selected' : ''}`}
                  onClick={() => handleOptionSelect('accessories', option.value, true)}
                  data-name="accessories"
                  data-value={option.value}
                >
                  {option.emoji}
                </div>
              ))}
            </div>
            <p className="fit-finder-card__visual-guide-text">📍 (Image Grid only, No Text Labels)</p>
          </div>
        </div>

        {/* Footwear */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">16. Which footwear do you like most?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'sneakers', emoji: '👟', label: 'Sneakers' },
              { value: 'flats', emoji: '🥿', label: 'Flats' },
              { value: 'heels', emoji: '👠', label: 'Heels' },
              { value: 'loafers', emoji: '👞', label: 'Loafers' },
              { value: 'boots', emoji: '🥾', label: 'Boots' },
              { value: 'sandals', emoji: '👡', label: 'Sandals' },
              { value: 'sliders', emoji: '🩴', label: 'Sliders' },
              { value: 'formal', emoji: '👔', label: 'Formal Shoes' },
              { value: 'ethnic', emoji: '🥿', label: 'Ethnic Footwear' },
              { value: 'sport', emoji: '⚽', label: 'Sport Shoes' },
              { value: 'platforms', emoji: '👠', label: 'Platforms' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('footwear', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('footwear', option.value)}
                data-name="footwear"
                data-value={option.value}
              >
                <div className="fit-finder-card__option-emoji">{option.emoji}</div>
                <div>{option.label}</div>
              </div>
            ))}
          </div>
          <p className="fit-finder-card__visual-guide-text">📍 Name with Footwear Image</p>
        </div>

        {/* Weather */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">17. What is the current weather in your area?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'summer', emoji: '☀️', label: 'Summer' },
              { value: 'rainy', emoji: '🌧️', label: 'Rainy' },
              { value: 'winter', emoji: '❄️', label: 'Winter' },
              { value: 'spring', emoji: '🌸', label: 'Spring' },
              { value: 'dry', emoji: '🏜️', label: 'Dry' },
              { value: 'snowy', emoji: '🌨️', label: 'Snowy' },
              { value: 'no-matter', emoji: '🤷', label: 'Doesn\'t Matter' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('weather', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('weather', option.value)}
                data-name="weather"
                data-value={option.value}
              >
                <div className="fit-finder-card__option-emoji">{option.emoji}</div>
                <div>{option.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Mood */}
        <div className="fit-finder-card__form-field">
          <label className="fit-finder-card__form-label shimmer">18. Any personal mood or condition you want to dress for?</label>
          <div className="fit-finder-card__option-grid">
            {[
              { value: 'periods', emoji: '🩸', label: 'On Periods' },
              { value: 'confident', emoji: '💪', label: 'Feeling Confident' },
              { value: 'low', emoji: '😔', label: 'Feeling Low' },
              { value: 'attention', emoji: '👀', label: 'Looking for Attention' },
              { value: 'simplicity', emoji: '🤍', label: 'Want Simplicity Today' },
              { value: 'lazy', emoji: '😴', label: 'Feeling Lazy' },
              { value: 'romantic', emoji: '💕', label: 'Romantic Mood' },
              { value: 'bold', emoji: '✨', label: 'Bold & Glamorous' },
              { value: 'surprised', emoji: '😲', label: 'Surprised' },
              { value: 'nothing', emoji: '🤷', label: 'Nothing Specific' }
            ].map(option => (
              <div 
                key={option.value}
                className={`fit-finder-card__option-card ${isSelected('mood', option.value) ? 'fit-finder-card__option-card--selected' : ''}`}
                onClick={() => handleOptionSelect('mood', option.value)}
                data-name="mood"
                data-value={option.value}
              >
                <div className="fit-finder-card__option-emoji">{option.emoji}</div>
                <div>{option.label}</div>
              </div>
            ))}
          </div>
          <div className="fit-finder-card__other-input">
            <label className="fit-finder-card__other-label">Other:</label>
            <input 
              type="text" 
              className="fit-finder-card__text-input"
              placeholder="Describe your mood..."
            />
          </div>
        </div>

        <div className="fit-finder-card__navigation">
          <button 
            className="fit-finder-card__prev-btn fit-finder-card__golden-glow"
            onClick={prevStep}
          >
            ⬅️ Previous
          </button>
          <button 
            className="fit-finder-card__submit-btn fit-finder-card__golden-glow"
            onClick={submitForm}
          >
            ✅ Submit Profile
          </button>
        </div>
      </div>

      {/* Success Message */}
      <div className={`fit-finder-card__section ${currentStep === 5 ? 'fit-finder-card__section--active' : ''}`} id="success-section">
        <div className="fit-finder-card__success-container">
          <div className="fit-finder-card__success-emoji">✨</div>
          <h2 className="fit-finder-card__success-title fit-finder-card__heading-font fit-finder-card__title-gradient">Profile Complete!</h2>
          <p className="fit-finder-card__success-message">Thank you for completing your GlamAura FitFinder profile!</p>
          <p className="fit-finder-card__success-submessage">Your personalized style recommendations are being prepared...</p>
          <div className="fit-finder-card__success-cta">
            <button className="fit-finder-card__success-btn fit-finder-card__golden-glow">View My Style Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FitFinderCard;