"use client";
import React, { useState, useEffect } from 'react';

export default function Assessment() {
  const [clickedOrder, setClickedOrder] = useState<number[]>([]);
  const [isReversing, setIsReversing] = useState(false);

  const handleCircleClick = (index: number) => {
    if (isReversing || clickedOrder.includes(index)) return;
    const newOrder = [...clickedOrder, index];
    setClickedOrder(newOrder);
    if (newOrder.length === 7) setIsReversing(true);
  };

  useEffect(() => {
    if (isReversing && clickedOrder.length > 0) {
      const timer = setTimeout(() => {
        setClickedOrder((prev) => prev.slice(0, -1));
      }, 500);
      return () => clearTimeout(timer);
    } else if (clickedOrder.length === 0) {
      setIsReversing(false);
    }
  }, [isReversing, clickedOrder]);

const positions = [
  { top: '10%', left: '50%' }, // Top (Higher)
  
  { top: '35%', left: '20%' }, // Upper Left (Wider)
  { top: '35%', left: '80%' }, // Upper Right (Wider)
  
  { top: '50%', left: '50%' }, // Center 
  
  { top: '65%', left: '20%' }, // Lower Left (Wider)
  { top: '65%', left: '80%' }, // Lower Right (Wider)
  
  { top: '90%', left: '50%' }  // Bottom (Lower)
];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black">
      <div className="relative w-80 h-80 scale-125">
        {positions.map((pos, index) => (
        <div
  key={index}
  onClick={() => handleCircleClick(index)}
  className={`absolute w-28 h-28 rounded-full border-2 cursor-pointer transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 
  ${clickedOrder.includes(index) 
    ? 'bg-[#E6178A]/20 border-[#E6178A] shadow-[0_0_15px_#E6178A,inset_0_0_15px_#E6178A]' 
    : 'border-white/30 bg-transparent'}`}
  style={{ top: pos.top, left: pos.left }}
/>
        ))}
      </div>
    </div>
  );
}