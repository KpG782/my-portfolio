"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function InteractiveJourney() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Auto-increment progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const bootMessages = [
    { text: "[  OK  ] Started Portfolio System", delay: 0 },
    { text: "[  OK  ] Loaded Skills Module", delay: 0.3 },
    { text: "[  OK  ] Mounted Projects Directory", delay: 0.6 },
    { text: "[  OK  ] Initialized Network Services", delay: 0.9 },
    { text: "Jessan Mojica IT Portfolio v1.0", delay: 1.2 },
  ];

  return (
    <div className="fixed inset-0 bg-gray-900 dark:bg-gray-950 z-50 flex items-center justify-center overflow-hidden font-mono">
      {/* Terminal Scanline Effect */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34, 197, 94, 0.1) 2px, rgba(34, 197, 94, 0.1) 4px)'}}></div>
      </div>

      {/* Main Content */}
      <motion.div
        className="max-w-2xl mx-auto px-6 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Boot Sequence Style */}
        <div className="bg-gray-800 dark:bg-gray-900 border border-green-500/50 dark:border-green-400/50 rounded p-8 max-w-2xl">
          {/* System Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-700 dark:border-gray-600">
            <div className="w-12 h-12 border-2 border-green-500 dark:border-green-400 flex items-center justify-center">
              <Terminal className="w-6 h-6 text-green-400 dark:text-green-300" strokeWidth={2} />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-green-400 dark:text-green-300">
                System Initialization
              </h1>
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Loading Portfolio System...
              </p>
            </div>
          </div>

          {/* Boot Messages */}
          <div className="space-y-2 mb-6 text-sm text-left">
            {bootMessages.map((msg, index) => (
              <motion.div
                key={index}
                className={index < 4 ? "text-green-400 dark:text-green-300" : "text-gray-400 dark:text-gray-500"}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: msg.delay }}
              >
                {msg.text}
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
              <span>Loading...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-gray-700 dark:bg-gray-600 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-green-400 dark:from-green-400 dark:to-green-300"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </div>

        {/* Skip Button */}
        <motion.button
          onClick={() => setIsVisible(false)}
          className="mt-4 text-gray-500 dark:text-gray-400 hover:text-green-400 dark:hover:text-green-300 text-xs transition"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          $ skip_intro
        </motion.button>
      </motion.div>
    </div>
  );
}
