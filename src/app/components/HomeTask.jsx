"use client";

import { useEffect, useState } from "react";
import ListTask from "./ListTask";
import FormTask from "./FormTask";
import { FaTasks } from "react-icons/fa";

async function loadTask() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tasks/`, {
    cache: "no-store",
  });
  return await res.json();
}

export default function HomeTask() {
  const [tasks, setTasks] = useState([]);

  const refreshTasks = async () => {
    const data = await loadTask();
    const sorted = [...data].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    setTasks(sorted);
  };

  useEffect(() => {
    refreshTasks();
  }, []);

  return (
    <div className="container mx-auto">
      {/* Título principal */}
      <header className="relative bg-gradient-to-r dark:bg-gray-900 text-blue-600 dark:text-blue-400 py-8 rounded-b-2xl shadow-md mb-10">
        <div className="flex flex-col items-center justify-center">
          <FaTasks className="text-5xl mb-3 drop-shadow-lg" />
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg">
            Gestor de Tareas Inteligente
          </h1>
          <p className="mt-2 text-sm md:text-base text-blue-100">
            Organiza, controla y completa tus pendientes fácilmente
          </p>
        </div>

        {/* Marca de agua */}
        <span className="absolute bottom-2 right-4 text-white/20 text-lg font-bold select-none">
          Denilpv
        </span>
      </header>

      {/* Contenedor principal */}
      <div className="flex gap-x-10">
        {/* Formulario */}
        <div className="w-1/3">
          <FormTask onTaskAdded={refreshTasks} />
        </div>

        {/* Lista de tareas */}
        <div className="flex-1">
          <ListTask tasks={tasks} onTaskAdded={refreshTasks} />
        </div>
      </div>

      {/* Marca de agua */}
      <div className="mt-6 text-center text-sm text-gray-400 select-none">
        © Denilpv
      </div>
    </div>
  );
}
