import { useState } from 'react';
import confetti from 'canvas-confetti';
import YesBtn from './Components/YesBtn';
import NoBtn from './Components/NoBtn';

const App = () => {
  const [isYes, setIsYes] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState({});
  const [hasMoved, setHasMoved] = useState(false);

  // 1. Confetti Logic
  const handleYesClick = () => {
    setIsYes(true);
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#800020', '#FFFFFF'] // Gold, Burgundy, White
    });

    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#ffa500']
          });
    }, 300);
  };

  // 2. Runaway Logic
  const moveButton = () => {
    setHasMoved(true);

    const width = window.innerWidth
    const height = window.innerHeight
    // Subtract button width/height (approx) to keep inside screen
    const newX = Math.floor(Math.random() * (width - 350));
    const newY = Math.floor(Math.random() * (height - 150));

    setNoBtnPosition({ top: `${newY}px`, left: `${newX}px`, position: 'absolute' });
  };

  return (
    // Main Container: Elegant Gradient Background
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-pink-50 via-white to-red-100 overflow-hidden relative">
      
      {/* Background Watermark (Optional Decoration) */}
      <div className="absolute -top-20 -right-20 text-[20rem] opacity-5 pointer-events-none select-none rotate-12">
        🌹
      </div>

      {!isYes ? (
        // The Glassmorphism Card
        <div className="relative z-10 bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border border-white/50 max-w-lg w-[90%] text-center">
          
          <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-rose-900 mb-8 leading-tight">
            Nkem, will you be my Valentine? 🌹
          </h1>
          
          <div className="mb-8 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=1000&auto=format&fit=crop" 
              alt="Roses" 
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-6">
            {/* YES Button - Gold & Burgundy */}
            <YesBtn handleYesClick={handleYesClick} />
            {/* NO Button - The Runner */}
            <NoBtn moveButton={moveButton} noBtnPosition={noBtnPosition} hasMoved={hasMoved} />
          </div>
        </div>
      ) : (
        /* Success State */
        <div className="relative z-10 bg-white/90 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border-2 border-amber-400 text-center animate-bounce-slight">
            <div className="text-6xl mb-4">💑</div>
            <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-rose-900 mb-4">
                Yay! I love you! ❤️
            </h1>
            <p className="font-['Poppins'] text-xl text-gray-600">
                Can't wait for our date!
            </p>
        </div>
      )}
    </div>
  );
};

export default App;