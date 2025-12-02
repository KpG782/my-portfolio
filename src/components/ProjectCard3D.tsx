"use client";

import React, { useState } from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ProjectCard3DProps {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  image: string;
  color: string;
}

export function ProjectCard3D({ title, description, tech, features, image, color }: ProjectCard3DProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <CardContainer className="inter-var">
        <CardBody 
          className="bg-gray-800 dark:bg-gray-900 relative group/card hover:shadow-2xl hover:shadow-green-500/[0.1] border border-gray-700 dark:border-gray-600 w-auto sm:w-full rounded-lg overflow-hidden shadow-lg font-mono"
        >
          {/* Project Image */}
          <CardItem translateZ="100" className="w-full">
            <div 
              className="relative h-40 overflow-hidden border-b-2 border-green-500 dark:border-green-400 cursor-pointer"
              onClick={() => setShowModal(true)}
            >
              <img 
                src={image} 
                alt={title}
                className="w-full h-full object-cover group-hover/card:scale-105 transition duration-500 grayscale group-hover/card:grayscale-0"
              />
              <div className="absolute inset-0 bg-gray-900/40"></div>
              <div className="absolute top-2 right-2 bg-gray-900/80 px-2 py-1 rounded text-green-400 dark:text-green-300 text-xs">
                [VIEW]
              </div>
            </div>
          </CardItem>

          <div className="p-4">
            {/* Title */}
            <CardItem
              translateZ="50"
              className="text-base font-bold text-green-400 dark:text-green-300 mb-2"
            >
              $ cat {title.toLowerCase().replace(/\s+/g, '_')}.txt
            </CardItem>
            
            {/* Description */}
            <CardItem
              as="p"
              translateZ="60"
              className="text-gray-300 dark:text-gray-400 leading-relaxed mb-3 text-xs"
            >
              {description}
            </CardItem>

          {/* Tech Stack */}
          <CardItem
            translateZ="70"
            className="flex flex-wrap gap-1.5 mb-3"
          >
            {tech.map((techItem, index) => (
              <span
                key={index}
                className="bg-gray-900/50 dark:bg-gray-950/50 border border-gray-600 dark:border-gray-700 text-cyan-400 dark:text-cyan-300 px-2 py-0.5 rounded text-xs"
              >
                {techItem}
              </span>
            ))}
          </CardItem>

          {/* View Details Button */}
          <CardItem translateZ="80">
            <button
              onClick={() => setShowModal(true)}
              className="w-full bg-gray-900/50 dark:bg-gray-950/50 hover:bg-gray-900 dark:hover:bg-gray-950 border border-gray-600 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 text-green-400 dark:text-green-300 px-3 py-2 rounded text-xs transition flex items-center justify-center gap-2"
            >
              <span>$ view_details</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </CardItem>
          </div>
        </CardBody>
      </CardContainer>

      {/* Linux-Style Modal Dialog */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="bg-gray-800 dark:bg-gray-900 rounded-lg border-2 border-green-500 dark:border-green-400 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Terminal Header */}
              <div className="bg-gray-700 dark:bg-gray-800 px-4 py-3 flex items-center justify-between border-b-2 border-green-500 dark:border-green-400">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-600" onClick={() => setShowModal(false)}></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-gray-300 dark:text-gray-400 text-sm">
                    jessan@portfolio:~/projects/{title.toLowerCase().replace(/\s+/g, '_')}
                  </span>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-green-400 dark:hover:text-green-300 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Terminal Content */}
              <div className="overflow-y-auto max-h-[calc(90vh-60px)]">
                {/* Project Image */}
                <div className="relative">
                  <img 
                    src={image} 
                    alt={title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Command Prompt */}
                  <div className="text-sm">
                    <span className="text-green-500 dark:text-green-400">jessan@portfolio</span>
                    <span className="text-gray-500 dark:text-gray-400">:</span>
                    <span className="text-blue-400 dark:text-blue-300">~</span>
                    <span className="text-gray-500 dark:text-gray-400">$</span>
                    <span className="text-gray-300 dark:text-gray-400 ml-2">cat project_details.md</span>
                  </div>

                  {/* Project Details */}
                  <div className="bg-gray-900/50 dark:bg-gray-950/50 border border-gray-700 dark:border-gray-600 rounded p-4 space-y-3">
                    <div className="text-yellow-400 dark:text-yellow-300 text-sm">## PROJECT_INFO</div>
                    
                    <div>
                      <span className="text-cyan-400 dark:text-cyan-300 text-sm">NAME:</span>
                      <span className="text-gray-300 dark:text-gray-400 text-sm ml-2">{title}</span>
                    </div>

                    <div>
                      <span className="text-cyan-400 dark:text-cyan-300 text-sm">DESCRIPTION:</span>
                      <p className="text-gray-300 dark:text-gray-400 text-sm mt-1">{description}</p>
                    </div>

                    <div>
                      <span className="text-cyan-400 dark:text-cyan-300 text-sm">TECH_STACK:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {tech.map((techItem, index) => (
                          <span
                            key={index}
                            className="bg-gray-800 dark:bg-gray-900 border border-gray-600 dark:border-gray-700 text-green-400 dark:text-green-300 px-3 py-1 rounded text-xs"
                          >
                            {techItem}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-cyan-400 dark:text-cyan-300 text-sm">FEATURES:</span>
                      <ul className="mt-2 space-y-1.5">
                        {features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-xs text-gray-300 dark:text-gray-400">
                            <span className="text-green-500 dark:text-green-400 flex-shrink-0">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-gray-700 dark:border-gray-600">
                      <span className="text-green-500 dark:text-green-400 text-xs">[COMPLETED]</span>
                      <span className="text-gray-500 dark:text-gray-600 text-xs ml-2">● Project Status</span>
                    </div>
                  </div>

                  {/* Close Command */}
                  <div className="text-sm pt-2">
                    <span className="text-green-500 dark:text-green-400">jessan@portfolio</span>
                    <span className="text-gray-500 dark:text-gray-400">:</span>
                    <span className="text-blue-400 dark:text-blue-300">~</span>
                    <span className="text-gray-500 dark:text-gray-400">$</span>
                    <button 
                      onClick={() => setShowModal(false)}
                      className="text-gray-400 dark:text-gray-500 hover:text-green-400 dark:hover:text-green-300 ml-2 transition"
                    >
                      exit
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
