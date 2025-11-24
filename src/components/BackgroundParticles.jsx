// components/BackgroundParticles.jsx
import React, { useEffect, useState } from 'react';

const BackgroundParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Usamos setTimeout para evitar el setState síncrono
    const timer = setTimeout(() => {
      const newParticles = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        size: Math.random() * 60 + 20,
        left: Math.random() * 100,
        animationDelay: Math.random() * 20,
        duration: Math.random() * 10 + 20
      }));
      setParticles(newParticles);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-particles">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            top: '120%',
            animationDelay: `${particle.animationDelay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundParticles;