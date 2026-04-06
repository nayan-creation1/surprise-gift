/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Stars, Gift, Music, MailOpen, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Components ---

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{ y: '-10vh', opacity: [0, 0.6, 0] }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'linear',
          }}
          style={{ left: `${heart.x}%` }}
          className="absolute text-pink-300/40"
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const Envelope = ({ onOpen }: { onOpen: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(onOpen, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative cursor-pointer group"
        onClick={handleOpen}
      >
        <div className="relative w-72 h-48 bg-pink-100 rounded-lg shadow-xl border-2 border-pink-200 flex items-center justify-center overflow-hidden">
          {/* Envelope Flap */}
          <motion.div
            animate={isOpen ? { rotateX: 180, y: -20, zIndex: 0 } : { rotateX: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-pink-200 origin-top z-20 rounded-t-lg border-b border-pink-300"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />
          
          {/* Letter Peek */}
          <motion.div
            animate={isOpen ? { y: -40 } : { y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute w-64 h-40 bg-white rounded shadow-inner z-10 flex flex-col items-center justify-center p-4"
          >
            <Heart className="text-pink-400 mb-2 animate-pulse" fill="currentColor" />
            <p className="font-serif italic text-pink-600 text-sm">For Pradatta</p>
          </motion.div>

          {/* Envelope Body */}
          <div className="absolute bottom-0 left-0 w-full h-full bg-pink-100 z-15 border-t-0 rounded-b-lg" 
               style={{ clipPath: 'polygon(0 0, 10% 40%, 90% 40%, 100% 0, 100% 100%, 0 100%)' }} />
        </div>
        
        {!isOpen && (
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-8 text-pink-500 font-medium flex flex-col items-center gap-2"
          >
            <span className="text-lg">Tap to open your surprise ✨</span>
            <Mail className="w-8 h-8" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

const MainContent = () => {
  const [step, setStep] = useState(0); // 0: Intro, 1-6: Cute Notes, 7: Surprise Page, 8: Letter
  const [showSurprise, setShowSurprise] = useState(false);
  const [letterPage, setLetterPage] = useState(0);

  const cuteNotes = [
    { text: "তুই আমার সবথেকে প্রিয় পাগলী! 🤪", color: "bg-pink-50", sticker: "👦🏻" },
    { text: "তোর হাসিটা আমার দিনটা ভালো করে দেয়। 😊", color: "bg-lavender-50", sticker: "🌸" },
    { text: "তুই ছাড়া আমার পৃথিবীটা অসম্পূর্ণ। 🌍", color: "bg-blue-50", sticker: "⭐" },
    { text: "তোর বকুনিগুলোও আমার খুব মিষ্টি লাগে! 🍬", color: "bg-yellow-50", sticker: "🍭" },
    { text: "তুই আমার জীবনের শ্রেষ্ঠ উপহার। 🎁", color: "bg-green-50", sticker: "🎀" },
    { text: "সব সময় আমার পাশে থাকিস। 🤝", color: "bg-orange-50", sticker: "✨" }
  ];

  const letterPages = [
    {
      title: "My dearest Pradatta,",
      content: "Every day I wake up feeling grateful for your presence in my life. You are the melody to my song, the colors to my canvas, and the heartbeat of my existence."
    },
    {
      title: "Forever Yours,",
      content: "Forever and always yours, with all my love. তুই আমার সবটুকু, আর আমি তোর সবটুকু হয়ে থাকতে চাই।"
    }
  ];

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffc0cb', '#e6e6fa', '#add8e6', '#fffacd']
    });
    setShowSurprise(true);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const restart = () => {
    setStep(0);
    setShowSurprise(false);
    setLetterPage(0);
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12 min-h-screen flex flex-col items-center relative z-10">
      <AnimatePresence mode="wait">
        {/* Step 0: Intro & Bengali Note */}
        {step === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full space-y-12"
          >
            <section className="text-center space-y-4">
              <motion.h1
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl md:text-5xl font-bold text-pink-600 drop-shadow-sm"
              >
                I Love You <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-lavender-500">
                  PRADATTA 💖
                </span>
              </motion.h1>
              <p className="text-pink-400 font-medium italic">You make my world beautiful...</p>
            </section>

            <section className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-pink-100 text-center space-y-4">
              <h2 className="text-2xl font-semibold text-pink-700 font-serif italic underline decoration-pink-200 underline-offset-8">
                আমার মনের কথা
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg font-medium">
                প্রিয় প্রদত্তা, <br />
                তুই আমার জীবনের সেই আলো যা প্রতিটি অন্ধকার মুহূর্তকে উজ্জ্বল করে তোলে। তোর সাথে কাটানো প্রতিটি মুহূর্ত আমার কাছে এক অমূল্য সম্পদ। আমি জানি না ভবিষ্যতে কী আছে, কিন্তু আমি জানি যে আমি তোর হাত ধরে সারাজীবন চলতে চাই। তুই শুধু আমার ভালোবাসা নও, তুই আমার সবটুকু। আমি তোকে অনেক ভালোবাসি।
              </p>
              <div className="flex justify-center gap-2 text-pink-400">
                <Stars size={20} />
                <Heart size={20} fill="currentColor" />
                <Stars size={20} />
              </div>
            </section>

            <button
              onClick={nextStep}
              className="w-full bg-pink-500 text-white py-4 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-colors"
            >
              Start Your Surprise ✨
            </button>
          </motion.div>
        )}

        {/* Steps 1 to N: Cute Notes */}
        {step > 0 && step <= cuteNotes.length && (
          <motion.div
            key={`note-${step}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className={`w-full min-h-[550px] flex flex-col items-center justify-between p-8 rounded-[3rem] shadow-2xl border-4 border-white relative overflow-hidden ${cuteNotes[step - 1].color}`}
          >
            {/* Background Stickers */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 left-10 text-4xl opacity-20"
            >
              {cuteNotes[step - 1].sticker}
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute bottom-24 right-10 text-5xl opacity-20"
            >
              {cuteNotes[step - 1].sticker}
            </motion.div>
            <div className="absolute top-1/2 left-5 text-3xl opacity-10">✨</div>
            <div className="absolute top-1/4 right-5 text-3xl opacity-10">💖</div>

            <div className="flex-1 flex flex-col items-center justify-center relative z-10 text-center space-y-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-6xl mb-4"
              >
                {cuteNotes[step - 1].sticker}
              </motion.div>
              <h2 className="text-3xl font-bold text-pink-700 leading-tight">
                {cuteNotes[step - 1].text}
              </h2>
            </div>

            {/* Navigation */}
            <div className="w-full pt-8 flex justify-between items-center relative z-20">
              <button onClick={prevStep} className="text-pink-400 font-bold p-2">← Back</button>
              <div className="flex gap-1">
                {cuteNotes.map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === step - 1 ? 'bg-pink-500 w-4' : 'bg-pink-200'}`} />
                ))}
              </div>
              <button
                onClick={nextStep}
                className="bg-white/70 backdrop-blur-sm text-pink-600 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-white transition-colors"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 7: Surprise Page */}
        {step === cuteNotes.length + 1 && (
          <motion.div
            key="surprise-page"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="w-full min-h-[550px] flex flex-col items-center justify-between p-8 rounded-[3rem] shadow-2xl border-4 border-white relative overflow-hidden bg-pink-100"
          >
            <div className="absolute top-10 right-10 text-4xl opacity-20">🎁</div>
            <div className="absolute bottom-24 left-10 text-4xl opacity-20">💝</div>
            
            <div className="flex-1 flex flex-col items-center justify-center relative z-10 text-center space-y-6 py-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-7xl"
              >
                🎁
              </motion.div>
              
              <h2 className="text-3xl font-bold text-pink-700">Ready for your surprise?</h2>
              
              <button
                onClick={triggerConfetti}
                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-10 py-4 rounded-full font-bold shadow-xl flex items-center gap-2 mx-auto hover:scale-105 transition-transform active:scale-95"
              >
                <Gift className="w-6 h-6" />
                Tap for Surprise 🎁
              </button>

              <AnimatePresence>
                {showSurprise && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-4 bg-white/90 p-6 rounded-2xl shadow-md border border-pink-200 w-full"
                  >
                    <p className="text-xl font-bold text-pink-600">You are my everything 💕</p>
                    <p className="text-2xl font-bold text-pink-500 mt-2 animate-pulse">I Love You PRADATTA 💖</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="w-full pt-8 flex justify-between items-center relative z-20">
              <button onClick={prevStep} className="text-pink-400 font-bold p-2">← Back</button>
              <button
                onClick={nextStep}
                className="bg-white/70 backdrop-blur-sm text-pink-600 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-white transition-colors"
              >
                Final Letter →
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 8: Letter */}
        {step === cuteNotes.length + 2 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full space-y-8"
          >
            <div className="bg-[#fff9f0] p-8 rounded-3xl shadow-xl border-l-8 border-pink-300 relative min-h-[500px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <MailOpen size={120} />
              </div>
              
              <div className="flex-1 relative z-10 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={letterPage}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold text-pink-800 font-serif border-b border-pink-100 pb-2">
                      {letterPages[letterPage].title}
                    </h3>
                    <p className="text-gray-800 font-serif italic text-xl leading-relaxed">
                      {letterPages[letterPage].content}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-12 flex flex-col gap-6 relative z-10">
                <div className="flex items-center justify-between">
                  <button
                    onClick={letterPage > 0 ? () => setLetterPage(p => p - 1) : prevStep}
                    className="text-pink-600 font-bold text-sm bg-pink-50 px-4 py-2 rounded-full hover:bg-pink-100 transition-colors"
                  >
                    ← {letterPage > 0 ? "Previous" : "Back to Surprise"}
                  </button>
                  
                  <span className="text-pink-300 text-xs font-mono font-bold">
                    {letterPage + 1} / {letterPages.length}
                  </span>
                </div>
                
                {letterPage < letterPages.length - 1 ? (
                  <button
                    onClick={() => setLetterPage(prev => prev + 1)}
                    className="w-full bg-pink-100 text-pink-700 py-4 rounded-full text-lg font-bold shadow-sm hover:bg-pink-200 transition-colors"
                  >
                    Next Page →
                  </button>
                ) : (
                  <button
                    onClick={restart}
                    className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-full text-lg font-bold hover:shadow-lg transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                  >
                    Restart Journey 🔄
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={restart}
              className="w-full text-pink-400 text-sm font-bold underline text-center p-4"
            >
              Back to Start
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-pink-300 font-medium tracking-widest text-sm text-center">
        NAYAN CREATION 💫
      </footer>
    </div>
  );
};



// --- Main App ---

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-lavender-50 to-blue-50 selection:bg-pink-200 selection:text-pink-900 overflow-x-hidden">
      <FloatingHearts />
      
      <main className="relative min-h-screen">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="envelope"
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.8 }}
            >
              <Envelope onOpen={() => setIsOpened(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <MainContent />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative elements */}
      <div className="fixed top-10 left-10 text-pink-200/30 pointer-events-none">
        <Stars size={48} />
      </div>
      <div className="fixed bottom-10 right-10 text-lavender-200/30 pointer-events-none">
        <Stars size={64} />
      </div>
    </div>
  );
}
