"use client";
import { useState } from "react";
import { MdCheckCircle } from "react-icons/md";
import ButtonEditTask from "./bottons/ButtonEditTask";
import ButtonDoneTask from "./bottons/ButtonDoneTask";
import ButtonDeleteTask from "./bottons/ButtonDeleteTask";

const CardTask = ({ task, onTaskAdded }) => {
  const [edit, setEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDecription, setNewDecription] = useState(task.description);

  return (
    <div
      key={task.id}
      className="bg-slate-800 text-slate-200 rounded-lg shadow-md p-4 mb-3 hover:bg-slate-700 transition-all duration-200"
    >
      <div className="flex justify-between items-start">
        {/* Contenido */}
        <div className="flex-1 mr-4">
          {!edit ? (
            <h2 className="text-lg font-semibold flex items-center gap-2">
              {task.title}
              {task.done && (
                <MdCheckCircle className="text-green-400 text-xl" />
              )}
            </h2>
          ) : (
            <input
              type="text"
              className="w-full p-2 mb-2 rounded-md bg-slate-600 text-slate-100 border border-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          )}

          {!edit ? (
            <p className="text-slate-400">{task.description}</p>
          ) : (
            <textarea
              rows={3}
              className="w-full p-2 rounded-md bg-slate-600 text-slate-100 border border-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={newDecription}
              onChange={(e) => setNewDecription(e.target.value)}
            ></textarea>
          )}
        </div>

        {/* Acciones */}
        <div className="flex flex-col gap-2">
          <ButtonEditTask
            id={task.id}
            edit={edit}
            setEdit={setEdit}
            newTitle={newTitle}
            newDecription={newDecription}
            onTaskAdded={onTaskAdded}
          />
          <ButtonDoneTask
            id={task.id}
            done={task.done}
            onTaskAdded={onTaskAdded}
          />
          <ButtonDeleteTask id={task.id} onTaskAdded={onTaskAdded} />
        </div>
      </div>
    </div>
  );
};

export default CardTask;
