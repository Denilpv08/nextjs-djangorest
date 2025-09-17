"use client";

import { useState } from "react";
import CardTask from "./CardTask";
import { MdOutlineChecklist } from "react-icons/md";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function ListTask({ tasks, onTaskAdded }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev - 2 >= 0 ? prev - 2 : Math.max(tasks.length - 2, 0)
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 2 < tasks.length ? prev + 2 : 0));
  };

  const visibleTasks = tasks.slice(currentIndex, currentIndex + 2);

  return (
    <div className="dark:bg-gray-900 p-6 rounded-xl shadow-lg text-white w-full h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 border-b border-blue-600 pb-2">
        <MdOutlineChecklist className="text-2xl text-blue-600 dark:text-blue-400" />
        <h1 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
          Lista de tareas
        </h1>
      </div>

      {/* Contenedor de Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {visibleTasks.length > 0 ? (
          visibleTasks.map((task) => (
            <CardTask task={task} key={task.id} onTaskAdded={onTaskAdded} />
          ))
        ) : (
          <p className="text-slate-400 italic col-span-2">
            No hay tareas registradas.
          </p>
        )}
      </div>

      {/* Navegación */}
      {tasks.length > 2 && (
        <div className="flex justify-center gap-6 mt-4">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition shadow-md"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition shadow-md"
          >
            <FaArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}
