"use client";

import { useState } from 'react';
import { ROUTINE_DATA, RoutineExercise } from '@/lib/routineData';

function ExerciseCard({ ex }: { ex: RoutineExercise }) {
  const [imgError, setImgError] = useState(false);
  const showGif = ex.gif_url && !imgError;

  const isBackMuscle = ex.wger_primary_muscle_id && [7, 8, 9, 11, 12, 15].includes(ex.wger_primary_muscle_id);
  const baseImage = isBackMuscle ? 'muscular_system_back.svg' : 'muscular_system_front.svg';

  return (
    <div className="bg-black border border-gray-800 rounded p-4 flex gap-4 items-center hover:border-gray-600 transition-colors">
      
      {/* Visual Container */}
      {showGif ? (
        <div className="relative w-16 h-24 flex-shrink-0 bg-gray-900 rounded overflow-hidden flex items-center justify-center border border-gray-700">
          <img 
            src={ex.gif_url!}
            alt={ex.name}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
        </div>
      ) : (
        <div className="relative w-16 h-24 flex-shrink-0 bg-gray-900 rounded overflow-hidden flex items-center justify-center border border-gray-800">
          {/* Base human body outline */}
          <img 
            src={`https://wger.de/static/images/muscles/${baseImage}`}
            alt="human body"
            className="absolute inset-0 w-full h-full object-contain opacity-40 p-2"
          />
          
          {/* Highlighted primary muscle (Red) */}
          {ex.wger_primary_muscle_id && (
            <img 
              src={`https://wger.de/static/images/muscles/main/muscle-${ex.wger_primary_muscle_id}.svg`}
              alt="primary muscle"
              className="absolute inset-0 w-full h-full object-contain p-2"
              style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(91%) saturate(7484%) hue-rotate(355deg) brightness(98%) contrast(116%)' }}
            />
          )}

          {/* Highlighted secondary muscle (Yellow/Orange) */}
          {ex.wger_secondary_muscle_id && (
            <img 
              src={`https://wger.de/static/images/muscles/secondary/muscle-${ex.wger_secondary_muscle_id}.svg`}
              alt="secondary muscle"
              className="absolute inset-0 w-full h-full object-contain p-2 opacity-80"
              style={{ filter: 'brightness(0) saturate(100%) invert(67%) sepia(61%) saturate(2331%) hue-rotate(2deg) brightness(108%) contrast(106%)' }}
            />
          )}
        </div>
      )}
      
      <div>
        <h4 className="text-sm font-bold text-white mb-1 lowercase">{ex.name}</h4>
        <p className="text-xs text-[#00ccff]">{ex.sets} sets × {ex.reps} reps</p>
      </div>
    </div>
  );
}

export function RoutinePagination({ recommendedDayNumber }: { recommendedDayNumber: number }) {
  const [currentDayNumber, setCurrentDayNumber] = useState(recommendedDayNumber);
  
  const currentDayIndex = currentDayNumber - 1;
  const routineDay = ROUTINE_DATA[currentDayIndex];

  const handlePrev = () => {
    setCurrentDayNumber(prev => (prev === 1 ? 7 : prev - 1));
  };

  const handleNext = () => {
    setCurrentDayNumber(prev => (prev === 7 ? 1 : prev + 1));
  };

  if (!routineDay) return null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 border-t border-gray-800 pt-6 gap-4">
        <h3 className="text-xs uppercase tracking-widest text-gray-500">
          {currentDayNumber === recommendedDayNumber ? "tomorrow's prescription" : "routine overview"}
        </h3>
        
        <div className="flex items-center gap-4 bg-[#111] px-4 py-2 rounded-full border border-gray-800">
          <button onClick={handlePrev} className="text-gray-500 hover:text-white transition-colors text-lg px-2">&larr;</button>
          <span className="text-sm font-bold text-[#00ccff] w-32 text-center">Day {routineDay.day}: {routineDay.title.split(' ')[0]}</span>
          <button onClick={handleNext} className="text-gray-500 hover:text-white transition-colors text-lg px-2">&rarr;</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {routineDay.exercises.map((ex, idx) => (
          <ExerciseCard key={idx} ex={ex} />
        ))}
      </div>
    </div>
  );
}
