"use client";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import CardTask from "./CardTask";

export default function ListTaskWrapper({ tasks }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? tasks.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === tasks.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative bg-slate-700 p-4 rounded-md text-white flex flex-col items-center">
      <h1 className="text-xl font-bold mb-4">Lista de tareas</h1>

      {/* Card actual */}
      {tasks.length > 0 ? (
        <CardTask task={tasks[currentIndex]} />
      ) : (
        <p className="text-slate-400">No hay tareas</p>
      )}

      {/* Controles */}
      {tasks.length > 1 && (
        <div className="flex justify-between items-center w-full mt-4">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-slate-600 hover:bg-slate-500 transition"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-slate-600 hover:bg-slate-500 transition"
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
