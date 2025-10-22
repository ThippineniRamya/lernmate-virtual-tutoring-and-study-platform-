import React, { useState } from 'react';
import Lottie from 'lottie-react';
import learningAnimation from '../assets/learning-animation.json';
import './LottieAnimation.css';

const LottieAnimation = () => {
  const [animationError, setAnimationError] = useState(false);

  const handleAnimationError = () => {
    setAnimationError(true);
  };

  return (
    <div className="lottie-container">
      <div className="lottie-content">
        <div className="lottie-animation">
          {!animationError ? (
            <Lottie 
              animationData={learningAnimation} 
              loop={true}
              autoplay={true}
              style={{ width: 300, height: 300 }}
              onError={handleAnimationError}
            />
          ) : (
            <div className="fallback-animation">
              <div className="book-animation">
                <div className="book">
                  <div className="book-cover"></div>
                  <div className="book-pages"></div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="lottie-message">
          <h2>Ready to level up your learning?</h2>
          <p>Upload an image or start exploring with LearnMate!</p>
        </div>
      </div>
    </div>
  );
};

export default LottieAnimation; 