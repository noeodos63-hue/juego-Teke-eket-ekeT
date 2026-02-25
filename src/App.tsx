/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SCENES, SceneId, Scene } from './constants';
import { 
  ShoppingCart, 
  Ghost, 
  Car, 
  Sword, 
  DoorOpen, 
  Search, 
  AlertTriangle,
  Volume2,
  VolumeX,
  Skull
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [currentSceneId, setCurrentSceneId] = useState<SceneId>('start');
  const [sceneHistory, setSceneHistory] = useState<SceneId[]>([]);
  const [inventory, setInventory] = useState<string[]>([]);
  const [money, setMoney] = useState(1000);
  const [energy, setEnergy] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const [showJumpscare, setShowJumpscare] = useState(false);

  const currentScene = SCENES[currentSceneId];

  useEffect(() => {
    if (currentScene.isJumpscare) {
      setShowJumpscare(true);
      const timer = setTimeout(() => setShowJumpscare(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [currentSceneId]);

  const handleChoice = (choice: any) => {
    if (choice.price) {
      if (money < choice.price) return;
      setMoney(prev => prev - choice.price);
    }

    if (choice.addMoney) {
      setMoney(prev => prev + choice.addMoney);
    }

    if (choice.getItem) {
      // Allow multiple items for consumables
      const consumables = ['Helado', 'Ramen', 'Leche Lala', 'Café'];
      if (consumables.includes(choice.getItem)) {
        setInventory(prev => [...prev, choice.getItem]);
        if (choice.getItem === 'Café') {
          setEnergy(100);
        }
      } else {
        setInventory(prev => Array.from(new Set([...prev, choice.getItem])));
      }
    }
    
    let nextSceneId = choice.nextScene;

    // Betrayal logic: If item is missing, go to betrayal ending
    if (choice.requiredItem && !inventory.includes(choice.requiredItem)) {
      nextSceneId = 'ending_betrayal';
    }

    if (nextSceneId === 'start') {
      setInventory([]);
      setMoney(1000);
      setEnergy(50);
      setSceneHistory([]);
    } else {
      setSceneHistory(prev => [...prev, currentSceneId]);
    }

    // Special logic for SEAT Córdoba 2002 start failure (30% chance)
    if (currentSceneId === 'car_escape_seat' && nextSceneId === 'ending_good') {
      const failureChance = Math.random();
      if (failureChance < 0.3) {
        setCurrentSceneId('car_failed_seat');
        return;
      }
    }

    setCurrentSceneId(nextSceneId);
  };

  const handleGoBack = () => {
    if (sceneHistory.length > 0) {
      const prevSceneId = sceneHistory[sceneHistory.length - 1];
      setSceneHistory(prev => prev.slice(0, -1));
      setCurrentSceneId(prevSceneId);
    }
  };

  const isChoiceDisabled = (choice: any) => {
    if (choice.price && money < choice.price) {
      return true;
    }
    return false;
  };

  return (
    <div className="relative min-h-screen w-full bg-horror-black font-sans selection:bg-horror-red selection:text-white overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Scanlines & Noise */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-10">
        <div className="scanline" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      </div>

      {/* UI Overlay */}
      {/* Status Bars and Inventory - Right Side */}
      <div className="fixed top-6 right-6 z-40 flex flex-col gap-4 items-end">
        <div className="bg-black/80 border border-white/10 px-4 py-2 rounded-lg backdrop-blur-md flex flex-col gap-2 w-48">
          <div className="flex items-center gap-2">
            <Skull className="w-4 h-4 text-horror-red animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest opacity-70">Status: Surviving</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: `${Math.min((money / 1500) * 100, 100)}%` }}
              className="h-full bg-emerald-500"
            />
          </div>
          <span className="text-[10px] font-mono text-emerald-500 font-bold">MONEY: ${money}</span>
        </div>

        <div className="bg-black/80 border border-white/10 px-4 py-2 rounded-lg backdrop-blur-md flex flex-col gap-2 w-48">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-mono uppercase tracking-widest opacity-70">Energía</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: "50%" }}
              animate={{ width: `${energy}%` }}
              className="h-full bg-blue-500"
            />
          </div>
          <span className="text-[10px] font-mono text-blue-400 font-bold">{energy === 100 ? 'MÁXIMA' : 'BAJA'}</span>
        </div>
        
        {/* Inventory Display */}
        <div className="flex flex-col gap-2 items-end">
          {inventory.map((item, idx) => (
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              key={idx} 
              className="bg-horror-red/20 border border-horror-red/50 px-4 py-2 rounded-lg backdrop-blur-md flex items-center gap-2"
            >
              {item === 'Escopeta' ? <Sword className="w-4 h-4 text-horror-red" /> : 
               item === 'Hacha' ? <Sword className="w-4 h-4 text-horror-red" /> :
               item === 'Cuchillo de Cocina' ? <Sword className="w-4 h-4 text-horror-red" /> :
               item === 'Llaves del Chevrolet' ? <Car className="w-4 h-4 text-horror-red" /> :
               item === 'Llaves del SEAT' ? <Car className="w-4 h-4 text-horror-red animate-pulse" /> :
               item === 'Ganzúa' ? <Search className="w-4 h-4 text-horror-red" /> :
               item === 'Palanca' ? <Search className="w-4 h-4 text-horror-red" /> :
               item === 'Distracción Activa' ? <Volume2 className="w-4 h-4 text-horror-red animate-pulse" /> :
               item === 'Carne Fresca' ? <AlertTriangle className="w-4 h-4 text-horror-red animate-bounce" /> :
               item === 'Protección de Seguridad' ? <Skull className="w-4 h-4 text-horror-red animate-pulse" /> :
               ['Ramen', 'Helado', 'Leche Lala', 'Café'].includes(item) ? <ShoppingCart className="w-4 h-4 text-horror-red" /> :
               <AlertTriangle className="w-4 h-4 text-horror-red" />}
              <span className="text-xs font-mono uppercase tracking-widest text-horror-red font-bold">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="fixed top-6 left-6 z-40">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 bg-black/50 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Game Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSceneId}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full max-w-[95vw] h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/5"
        >
          {/* Scene Image */}
          <div className="absolute inset-0">
            <img 
              src={currentScene.image} 
              alt={currentScene.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-horror-black via-transparent to-transparent opacity-90" />
            <div className="absolute inset-0 bg-horror-black/20" />
          </div>

          {/* Scene Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-horror-red font-bold">
                  Location // {currentSceneId.replace('_', ' ')}
                </h2>
                <h1 className={cn(
                  "text-3xl sm:text-5xl font-horror tracking-wide",
                  currentScene.id.startsWith('ending') ? "text-horror-red glitch" : "text-white"
                )}>
                  {currentScene.title}
                </h1>
              </div>

              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed font-light">
                {currentScene.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {sceneHistory.length > 0 && !currentScene.id.startsWith('ending') && (
                  <button
                    onClick={handleGoBack}
                    className="group relative px-8 py-4 bg-white/5 border border-white/30 rounded-xl transition-all duration-300 overflow-hidden hover:bg-white/10"
                  >
                    <span className="relative flex items-center gap-3 text-sm font-mono uppercase tracking-widest font-bold text-white/70 group-hover:text-white">
                      ← Retroceder
                    </span>
                  </button>
                )}
                {currentScene.choices
                  .filter(choice => {
                    if (!choice.getItem) return true;
                    const consumables = ['Helado', 'Ramen', 'Leche Lala', 'Café'];
                    if (consumables.includes(choice.getItem)) return true;
                    return !inventory.includes(choice.getItem);
                  })
                  .map((choice, idx) => {
                    const disabled = isChoiceDisabled(choice);
                    return (
                      <button
                        key={idx}
                        disabled={disabled}
                        onClick={() => handleChoice(choice)}
                        className={cn(
                          "group relative px-8 py-4 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 overflow-hidden",
                          disabled ? "opacity-30 cursor-not-allowed grayscale" : "hover:bg-horror-red/20 hover:border-horror-red/50"
                        )}
                      >
                        {!disabled && <div className="absolute inset-0 bg-horror-red/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />}
                        <span className="relative flex items-center gap-3 text-sm font-mono uppercase tracking-widest font-bold">
                          {choice.text}
                          {choice.price && <span className="text-emerald-500 ml-2">${choice.price}</span>}
                          {disabled ? <AlertTriangle className="w-4 h-4 text-horror-red" /> : <DoorOpen className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />}
                        </span>
                        {disabled && (
                          <div className="absolute bottom-1 left-0 w-full text-[8px] text-center text-horror-red font-bold uppercase tracking-tighter">
                            {choice.price && money < choice.price ? "Dinero insuficiente" : `Requiere: ${choice.requiredItem}`}
                          </div>
                        )}
                      </button>
                    );
                  })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Jumpscare Overlay */}
      <AnimatePresence>
        {showJumpscare && (
          <motion.div
            initial={{ opacity: 0, scale: 2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 z-[100] bg-horror-black flex items-center justify-center overflow-hidden"
          >
            <img 
              src="https://picsum.photos/seed/scary/1920/1080?grayscale&blur=2" 
              className="w-full h-full object-cover opacity-80"
              alt="Jumpscare"
            />
            <div className="absolute inset-0 bg-horror-red/20 animate-pulse" />
            <h1 className="absolute text-[20vw] font-horror text-horror-red glitch opacity-90">
              TEKE TEKE
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="mt-8 text-center space-y-2 opacity-30 hover:opacity-100 transition-opacity duration-500">
        <p className="text-[10px] font-mono uppercase tracking-[0.5em]">
          Inspired by Japanese Urban Legends
        </p>
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <Car className="w-3 h-3" />
            <span className="text-[9px] font-mono">CHEVROLET ESCAPE SYSTEM ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 text-horror-red" />
            <span className="text-[9px] font-mono">3 ENDINGS DETECTED</span>
          </div>
        </div>
      </div>
    </div>
  );
}
