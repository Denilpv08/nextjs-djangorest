import { IconButton, Tooltip } from "@mui/material";
import { MdCheckCircle } from "react-icons/md";

const ButtonDoneTask = ({ id, done, onTaskAdded }) => {
  const handleTaskDone = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tasks/${id}/done/`,
      {
        method: "POST",
      }
    );

    if (res.status === 200) {
      onTaskAdded();
    }
  };

  return (
    <Tooltip title={done ? "Marcar como pendiente" : "Marcar como completada"}>
      <IconButton
        color={done ? "warning" : "success"}
        onClick={() => handleTaskDone(id)}
      >
        <MdCheckCircle />
      </IconButton>
    </Tooltip>
  );
};

export default ButtonDoneTask;
