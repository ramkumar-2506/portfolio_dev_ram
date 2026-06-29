import React, { useRef, useState } from 'react';

const Tilt = ({ children, className = "", maxTilt = 15, scale = 1.05 }) => {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s ease-out',
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left; // mouse x relative to card
    const y = e.clientY - top;  // mouse y relative to card

    // Calculate rotation: middle is 0, edges range from -maxTilt to maxTilt
    const rotateY = ((x / width) - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - (y / height)) * maxTilt * 2;

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transformStyle}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

export default Tilt;
