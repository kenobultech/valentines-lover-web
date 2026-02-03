"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Pacifico, Nunito } from "next/font/google";
import Image from "next/image";
import { Heart } from "lucide-react";

// 1. Fonts
const pacifico = Pacifico({ subsets: ["latin"], weight: "400" });
const nunito = Nunito({ subsets: ["latin"] });

// 2. Background Hearts
const FallingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    setHearts(
      Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: Math.random() * 5 + 5,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: "110vh", opacity: [0, 1, 0] }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{ left: `${heart.left}%` }}
          className="absolute text-pink-400 opacity-20"
        >
          <Heart fill="currentColor" size={30} />
        </motion.div>
      ))}
    </div>
  );
};

export default function ValentinePage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  // 3. SMART BUTTON GROWTH
  const yesButtonSize = noCount * 5 + 20; 

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    
    // Confetti logic
    const end = Date.now() + 3000;
    const colors = ["#ff0000", "#ff69b4", "#ffc0cb"];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });

    frame();
  };

  const getNoButtonText = () => {
    const phrases = [
      "No", "Are you sure?", "Venesa, really?", "Think again!",
      "Last chance!", "Surely not?", "You might regret this!",
      "Give it another thought!", "Are you absolutely sure?",
      "This could be a mistake!", "Have a heart!",
      "Don't be so cold!", "Change of heart?",
      "Wouldn't you reconsider?", "Is that your final answer?",
      "You're breaking my heart ;(",
      "Plsss? 🥺",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className={`relative flex flex-col items-center justify-center min-h-screen w-full bg-linear-to-br from-pink-100 via-red-50 to-pink-200 overflow-hidden ${nunito.className}`}>
      
      {/* --- CORNER FLOWERS --- */}
      {/* Note: 'pointer-events-none' ensures she can still click buttons if the flowers overlap */}
      
      {/* Top Left */}
      <div className="absolute top-5 left-5 w-20 md:w-32 lg:w-40 pointer-events-none z-0 opacity-80 -rotate-12">
        <Image src="/images/flower-1.png" alt="Flower 1" width={200} height={200} className="object-contain" />
      </div>

      {/* Top Right */}
      <div className="absolute top-5 right-5 w-20 md:w-32 lg:w-40 pointer-events-none z-0 opacity-80 rotate-12">
        <Image src="/images/flower-2.png" alt="Flower 2" width={200} height={200} className="object-contain" />
      </div>

      {/* Bottom Left */}
      <div className="absolute bottom-5 left-5 w-20 md:w-32 lg:w-40 pointer-events-none z-0 opacity-80 rotate-6">
        <Image src="/images/flower-3.png" alt="Flower 3" width={200} height={200} className="object-contain" />
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-5 right-5 w-20 md:w-32 lg:w-40 pointer-events-none z-0 opacity-80 -rotate-6">
        <Image src="/images/flower-4.png" alt="Flower 4" width={200} height={200} className="object-contain" />
      </div>


      {/* --- MAIN CONTENT --- */}
      <FallingHearts />

      <div className="z-10 text-center w-full px-4 flex flex-col items-center justify-center max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {yesPressed ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center space-y-6"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <Image
                  src="/images/success.gif" 
                  alt="Success"
                  fill
                  className="object-contain drop-shadow-2xl"
                  unoptimized
                />
              </div>
              
              <h1 className={`text-4xl md:text-6xl font-extrabold text-red-600 tracking-wide drop-shadow-md ${pacifico.className}`}>
                Yay! I love you Venesa! ❤️
              </h1>
            </motion.div>
          ) : (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center w-full space-y-8"
            >
              <div className="relative w-48 h-48 md:w-64 md:h-64">
                <Image
                  src="/images/asking.gif"
                  alt="Asking"
                  fill
                  className="object-contain drop-shadow-2xl"
                  unoptimized
                />
              </div>

              <h1 className={`text-3xl md:text-6xl font-bold text-pink-600 leading-tight drop-shadow-sm px-2 ${pacifico.className}`}>
                Venesa, will you be my Valentine?
              </h1>
              
              <div className="flex flex-col items-center gap-4 w-full">
                <button
                  className={`bg-green-500 hover:bg-green-600 text-white font-extrabold rounded-full transition-all duration-300 shadow-xl border-b-4 border-green-700 active:border-b-0`}
                  style={{ 
                    fontSize: `${yesButtonSize}px`,
                    maxWidth: '90vw', 
                    whiteSpace: 'normal',
                    padding: `${yesButtonSize * 0.5}px ${yesButtonSize * 1.5}px` 
                  }}
                  onClick={handleYesClick}
                >
                  Yes
                </button>

                <button
                  onClick={handleNoClick}
                  className="bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-200 text-lg md:text-xl"
                >
                  {getNoButtonText()}
                </button>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}