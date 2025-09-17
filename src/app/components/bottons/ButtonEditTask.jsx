import { IconButton, Tooltip } from "@mui/material";
import { useState } from "react";
import { MdCancel, MdEdit, MdSave } from "react-icons/md";

const ButtonEditTask = ({
  setEdit,
  edit,
  id,
  newTitle,
  newDecription,
  onTaskAdded,
}) => {
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tasks/${id}/`,
      {
        method: "PUT",
        body: JSON.stringify({ title: newTitle, description: newDecription }),
        headers: {
          "content-type": "application/json",
        },
      }
    );

    if (res.status === 200) {
      onTaskAdded();
      setEdit(!edit);
      setLoading(false);
    }
  };

  return (
    <>
      {!edit ? (
        <Tooltip title="Editar">
          <IconButton color="primary" onClick={() => setEdit(!edit)}>
            <MdEdit />
          </IconButton>
        </Tooltip>
      ) : (
        <>
          <Tooltip title="Guardar cambios">
            <IconButton color="success" onClick={() => handleUpdate(id)}>
              <MdSave />
            </IconButton>
          </Tooltip>
          <Tooltip title="Cancelar edición">
            <IconButton
              disabled={loading}
              color="warning"
              onClick={() => setEdit(false)}
            >
              <MdCancel />
            </IconButton>
          </Tooltip>
        </>
      )}
    </>
  );
};

export default ButtonEditTask;
