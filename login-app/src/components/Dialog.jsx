import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

/**
 * A reusable confirmation dialog component
 *
 * Props:
 * - open (bool): Whether dialog is visible
 * - title (string): Dialog title text
 * - message (string): Dialog body message
 * - onClose (function): Called when "Close" button is clicked
 * - onConfirm (function): Called when "Confirm" button is clicked
 * - showConfirm (bool): If false, hides the Confirm button
 * - confirmLabel (string): Custom label for Confirm button
 * - closeLabel (string): Custom label for Close button
 * - confirmColor (string): Optional MUI color (default: "error")
 */
export default function CustomDialog({
  open,
  title,
  message,
  onClose,
  onConfirm,
  showConfirm = true,
  confirmLabel = "Confirm",
  closeLabel = "Close",
  confirmColor = "error",
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={onClose}>
          {closeLabel}
        </Button>

        {showConfirm && (
          <Button
            variant="contained"
            color={confirmColor}
            onClick={onConfirm}
            autoFocus
          >
            {confirmLabel}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
