"use client";

import React from "react";
import { EncryptedText } from "./ui/encrypted-text";

export function HeroContent() {
  return (
    <div className="flex-1 text-left font-mono">
      {/* Command Prompt */}
      <div className="mb-4">
        <span className="text-green-500">jessan@portfolio</span>
        <span className="text-gray-500">:</span>
        <span className="text-blue-400">~</span>
        <span className="text-gray-500">$</span>
        <span className="text-gray-300 ml-2">cat profile.txt</span>
      </div>

      {/* File Output */}
      <div className="bg-gray-900/50 dark:bg-gray-950/50 border border-gray-700 dark:border-gray-600 rounded p-4 mb-4">
        <div className="text-yellow-400 dark:text-yellow-300 text-sm mb-2">## PROFILE.TXT</div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-green-400 dark:text-green-300">
          JESSAN Q. MOJICA
        </h1>
        
        <div className="space-y-1 text-sm text-gray-300 dark:text-gray-400 mb-3">
          <div><span className="text-cyan-400 dark:text-cyan-300">Role:</span> 4th Year IT Student</div>
          <div><span className="text-cyan-400 dark:text-cyan-300">Major:</span> Information and Network Security</div>
          <div><span className="text-cyan-400 dark:text-cyan-300">Institution:</span> Bachelor of Science in Information Technology</div>
        </div>
        
        <div className="border-t border-gray-700 dark:border-gray-600 pt-3 mt-3">
          <div className="text-yellow-400 dark:text-yellow-300 text-xs mb-2">## ABOUT</div>
          <p className="text-sm text-gray-300 dark:text-gray-400 leading-relaxed">
            Dedicated IT student specializing in server administration, network configuration, 
            and cybersecurity. Strong foundation in leadership and problem-solving.
          </p>
        </div>
        
        <div className="border-t border-gray-700 dark:border-gray-600 pt-3 mt-3">
          <div className="text-yellow-400 dark:text-yellow-300 text-xs mb-2">## CAREER_GOAL</div>
          <p className="text-sm text-gray-300 dark:text-gray-400">
            Advance as a cybersecurity and network specialist, driving secure and innovative IT solutions.
          </p>
        </div>
      </div>

      {/* Command Prompt for Actions */}
      <div className="mb-3">
        <span className="text-green-500">jessan@portfolio</span>
        <span className="text-gray-500">:</span>
        <span className="text-blue-400">~</span>
        <span className="text-gray-500">$</span>
        <span className="text-gray-300 ml-2">ls -la ~/documents/</span>
      </div>

      {/* File Listing Style */}
      <div className="bg-gray-900/50 dark:bg-gray-950/50 border border-gray-700 dark:border-gray-600 rounded p-3 mb-4 text-xs">
        <div className="space-y-1">
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:bg-gray-700/50 dark:hover:bg-gray-800/50 p-2 rounded transition group"
          >
            <span className="text-blue-400 dark:text-blue-300">-rw-r--r--</span>
            <span className="text-gray-500 dark:text-gray-400">1</span>
            <span className="text-yellow-400 dark:text-yellow-300">jessan</span>
            <span className="text-gray-500 dark:text-gray-400">staff</span>
            <span className="text-gray-400 dark:text-gray-500">2.4M</span>
            <span className="text-gray-400 dark:text-gray-500">Dec 02</span>
            <span className="text-green-400 dark:text-green-300 group-hover:text-green-300 dark:group-hover:text-green-200">resume.pdf</span>
            <span className="text-gray-600 dark:text-gray-500 ml-auto">[view]</span>
          </a>
          <a 
            href="/resume.pdf" 
            download="Jessan_Mojica_Resume.pdf"
            className="flex items-center gap-3 hover:bg-gray-700/50 dark:hover:bg-gray-800/50 p-2 rounded transition group"
          >
            <span className="text-blue-400 dark:text-blue-300">-rw-r--r--</span>
            <span className="text-gray-500 dark:text-gray-400">1</span>
            <span className="text-yellow-400 dark:text-yellow-300">jessan</span>
            <span className="text-gray-500 dark:text-gray-400">staff</span>
            <span className="text-gray-400 dark:text-gray-500">2.4M</span>
            <span className="text-gray-400 dark:text-gray-500">Dec 02</span>
            <span className="text-green-400 dark:text-green-300 group-hover:text-green-300 dark:group-hover:text-green-200">resume.pdf</span>
            <span className="text-gray-600 dark:text-gray-500 ml-auto">[download]</span>
          </a>
        </div>
      </div>

      {/* Contact Info - Command Style */}
      <div className="mb-2">
        <span className="text-green-500">jessan@portfolio</span>
        <span className="text-gray-500">:</span>
        <span className="text-blue-400">~</span>
        <span className="text-gray-500">$</span>
        <span className="text-gray-300 ml-2">cat contact.info</span>
      </div>

      <div className="bg-gray-900/50 dark:bg-gray-950/50 border border-gray-700 dark:border-gray-600 rounded p-3 text-xs space-y-1">
        <a href="tel:09982003172" className="flex items-center gap-2 hover:text-green-300 dark:hover:text-green-200 transition">
          <span className="text-cyan-400 dark:text-cyan-300">PHONE:</span>
          <span className="text-gray-300 dark:text-gray-400">0998 200 3172</span>
        </a>
        <a href="mailto:jessanmojics@gmail.com" className="flex items-center gap-2 hover:text-green-300 dark:hover:text-green-200 transition">
          <span className="text-cyan-400 dark:text-cyan-300">EMAIL:</span>
          <span className="text-gray-300 dark:text-gray-400">jessanmojics@gmail.com</span>
        </a>
        <a href="https://www.linkedin.com/in/jessan-mojica/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-300 dark:hover:text-green-200 transition">
          <span className="text-cyan-400 dark:text-cyan-300">LINKEDIN:</span>
          <span className="text-gray-300 dark:text-gray-400">linkedin.com/in/jessan-mojica</span>
        </a>
      </div>
    </div>
  );
}
