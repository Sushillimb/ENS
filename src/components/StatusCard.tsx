/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { StatusItem } from '../constants';

interface StatusCardProps {
  status: StatusItem;
}

export default function StatusCard({ status }: StatusCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedEnglish, setCopiedEnglish] = useState(false);
  const [copiedNepali, setCopiedNepali] = useState(false);

  const [isLiked, setIsLiked] = useState(false);
  const [showShareFeedback, setShowShareFeedback] = useState(false);
  const [showChatFeedback, setShowChatFeedback] = useState(false);

  const handleCopy = async (text: string, type: 'en' | 'np') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'en') {
        setCopiedEnglish(true);
        setTimeout(() => setCopiedEnglish(false), 2000);
      } else {
        setCopiedNepali(true);
        setTimeout(() => setCopiedNepali(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShareFeedback(true);
    setTimeout(() => setShowShareFeedback(false), 2000);
  };

  const handleChat = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowChatFeedback(true);
    setTimeout(() => setShowChatFeedback(false), 2000);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-black overflow-hidden snap-start">
      <div 
        className="relative w-full max-w-md h-[80vh] cursor-pointer perspective-1000 px-6"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          className="relative w-full h-full preserve-3d transition-all duration-700"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* Front - English */}
          <div className="absolute inset-0 w-full h-full backface-hidden bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-center items-center text-center">
            <div className="absolute top-6 left-6 text-rose-soft font-mono text-xs uppercase tracking-widest">
              English Status
            </div>
            
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-white tracking-tight leading-tight">
              "{status.english}"
            </h2>

            <div className="absolute bottom-10 flex gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(status.english, 'en');
                }}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 text-white px-5 py-3 rounded-full transition-all text-sm font-medium backdrop-blur-md"
                id={`copy-en-${status.id}`}
              >
                {copiedEnglish ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                {copiedEnglish ? 'Copied' : 'Copy English'}
              </button>
            </div>
            
            <div className="absolute bottom-24 text-rose-primary/40 animate-pulse flex items-center gap-2">
              <RotateCcw size={14} />
              <span className="text-xs uppercase tracking-tighter">Tap to Flip</span>
            </div>
          </div>

          {/* Back - Nepali */}
          <div 
            className="absolute inset-0 w-full h-full backface-hidden bg-zinc-900 border border-rose-primary/20 rounded-3xl p-8 flex flex-col justify-center items-center text-center"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="absolute top-6 left-6 text-rose-primary font-mono text-xs uppercase tracking-widest">
              Nepali Translation
            </div>

            <h2 className="text-3xl md:text-4xl font-sans font-medium text-white tracking-tight leading-relaxed">
              "{status.nepali}"
            </h2>

            <div className="absolute bottom-10 flex gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(status.nepali, 'np');
                }}
                className="flex items-center gap-2 bg-rose-primary/20 hover:bg-rose-primary/30 active:scale-95 text-rose-soft px-5 py-3 rounded-full transition-all text-sm font-medium backdrop-blur-md border border-rose-primary/30"
                id={`copy-np-${status.id}`}
              >
                {copiedNepali ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                {copiedNepali ? 'Copied' : 'Copy Nepali'}
              </button>
            </div>

            <div className="absolute bottom-24 text-zinc-600 flex items-center gap-2">
              <RotateCcw size={14} />
              <span className="text-xs uppercase tracking-tighter">Tap to Flip Back</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Side HUD items */}
      <div className="absolute right-4 bottom-24 flex flex-col gap-6 items-center">
        <button 
          className="w-12 h-12 bg-zinc-800 rounded-full border-2 border-rose-primary/50 overflow-hidden flex items-center justify-center active:scale-90 transition-transform"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full h-full bg-rose-primary flex items-center justify-center text-white font-bold text-sm italic">
            ESN
          </div>
        </button>
        
        <div className="flex flex-col items-center gap-1">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={`w-10 h-10 flex items-center justify-center transition-colors active:scale-125 duration-150 ${isLiked ? 'text-rose-primary' : 'text-white'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "currentColor"}><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001Z" /></svg>
          </button>
          <span className="text-white text-xs font-semibold">{isLiked ? '1.2k' : '1.1k'}</span>
        </div>

        <div className="flex flex-col items-center gap-1 relative">
          <button 
            className="w-10 h-10 flex items-center justify-center text-white active:scale-110 transition-transform"
            onClick={handleChat}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2 22l5-1.338C8.47 21.513 10.179 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Zm0 18c-1.477 0-2.854-.396-4.043-1.082l-2.885.772.772-2.885C5.161 15.617 4.764 14.239 4.764 12.763 4.764 8.477 8.477 4.764 12.763 4.764 17.049 4.764 20.762 8.477 20.762 12.763 20.762 17.049 17.049 20.762 12.763 20.762Z"/></svg>
          </button>
           <span className="text-white text-xs font-semibold">42</span>

           <AnimatePresence>
            {showChatFeedback && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: -60 }}
                exit={{ opacity: 0 }}
                className="absolute right-12 bg-white text-black px-3 py-1 rounded text-xs font-bold whitespace-nowrap shadow-lg"
              >
                Comments Coming Soon
              </motion.div>
            )}
           </AnimatePresence>
        </div>

        <div className="flex flex-col items-center gap-1 relative">
          <button 
            className="w-10 h-10 flex items-center justify-center text-white active:scale-110 transition-transform"
            onClick={handleShare}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11L14 4V8C7 9 4 14 3 19C5.5 15.5 9 13.9 14 13.9V18L21 11Z"/></svg>
          </button>
           <span className="text-white text-xs font-semibold">Share</span>
           
           <AnimatePresence>
            {showShareFeedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: -40 }}
                exit={{ opacity: 0 }}
                className="absolute right-12 bg-rose-primary text-white px-3 py-1 rounded text-xs font-bold whitespace-nowrap"
              >
                Link Copied!
              </motion.div>
            )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
