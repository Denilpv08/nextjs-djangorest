"use client";
import { useState } from "react";
import {
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { MdDelete } from "react-icons/md";

const ButtonDeleteTask = ({ id, onTaskAdded }) => {
  const [open, setOpen] = useState(false); // controla el modal
  const [loading, setLoading] = useState(false); // para mostrar mientras elimina

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDelete = async () => {
    setLoading(true);
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tasks/${id}/`,
      {
        method: "DELETE",
      }
    );

    if (res.status === 204) {
      onTaskAdded();
    }

    setLoading(false);
    setOpen(false);
  };

  return (
    <>
      {/* Botón principal */}
      <Tooltip title="Eliminar">
        <IconButton color="error" onClick={handleOpen}>
          <MdDelete />
        </IconButton>
      </Tooltip>

      {/* Modal de confirmación */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography>¿Seguro que quieres eliminar esta tarea?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancelar
          </Button>
          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
            disabled={loading}
          >
            {loading ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ButtonDeleteTask;
