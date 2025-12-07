import { useState } from "react";

/**
 * A reusable dialog hook for managing open/close/confirm states.
 *
 * Returns:
 *  - open: Boolean, whether dialog is visible
 *  - handleClickOpen: Function to open dialog
 *  - handleClose: Function to close dialog
 *  - handleConfirm: Function that runs custom action and closes dialog
 */
function useDialog() {
  const [open, setOpen] = useState(false);

  // 🔹 Open dialog
  const handleClickOpen = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setOpen(true);
  };

  // 🔹 Close dialog
  const handleClose = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setOpen(false);
  };

  // 🔹 Confirm action (optional)
  const handleConfirm = async (callback, e) => {
    if (e?.preventDefault) e.preventDefault();
    if (callback) await callback(); // execute parent-provided action
    setOpen(false);
  };

  return { open, setOpen, handleClickOpen, handleClose, handleConfirm };
}

export default useDialog;
