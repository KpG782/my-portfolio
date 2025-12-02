"use client";

import React from "react";
import { EncryptedText } from "./ui/encrypted-text";

export function AboutContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border-t-4 border-pink-600 dark:border-pink-500">
        <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6">
          I am a dedicated IT student with expertise in server administration, network configuration, 
          digital forensics, and web development. My technical foundation is complemented by strong 
          leadership, time management, and problem-solving skills. I thrive under pressure and am 
          committed to{" "}
          <EncryptedText 
            text="delivering excellent results in every task I take on."
            className="text-pink-600 dark:text-pink-400 font-semibold"
          />
        </p>
        <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6">
          My goal is to contribute to{" "}
          <EncryptedText 
            text="innovative IT solutions"
            className="text-purple-600 dark:text-purple-400 font-semibold"
          />{" "}
          while gaining meaningful experiences that will help me grow into a competent and reliable professional.
        </p>
        
        <div className="mt-8 p-6 bg-gradient-to-r from-pink-50 to-purple-50 dark:from-gray-700 dark:to-purple-900 rounded-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Career Goals</h3>
          <p className="text-gray-800 dark:text-gray-200">
            To advance as a cybersecurity and network specialist, leveraging my technical and 
            leadership skills to drive secure, efficient, and innovative IT solutions for organizations.
          </p>
        </div>
      </div>

      {/* Resume Download Section */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 dark:from-pink-700 dark:to-purple-700 rounded-xl shadow-lg p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-4">My Resume</h3>
        <p className="text-white/90 mb-6">
          View or download my complete resume to learn more about my experience and qualifications.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-white text-pink-600 font-bold py-3 px-8 rounded-lg hover:bg-pink-50 transition shadow-lg hover:shadow-xl group"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            <span>View Resume</span>
          </a>
          <a 
            href="/resume.pdf" 
            download="Jessan_Mojica_Resume.pdf"
            className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white font-bold py-3 px-8 rounded-lg hover:bg-white/20 transition border-2 border-white/30 group"
          >
            <svg className="w-6 h-6 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
