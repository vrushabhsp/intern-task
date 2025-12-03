import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from '@mui/material';
import API from '../lib/api';

export default function TaskDialog({ open, onClose, onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const create = async () => {
    try {
      const res = await API.post('/tasks', { title, description });
      onCreated(res.data);
      setTitle('');
      setDescription('');
    } catch (err) { console.error(err); }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>New Task</DialogTitle>
      <DialogContent>
        <TextField label="Title" value={title} onChange={(e)=>setTitle(e.target.value)} fullWidth margin="normal" />
        <TextField label="Description" value={description} onChange={(e)=>setDescription(e.target.value)} fullWidth margin="normal" multiline rows={3} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={create} variant="contained">Create</Button>
      </DialogActions>
    </Dialog>
  );
}
