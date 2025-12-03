import { useEffect, useState } from 'react';
import Router from 'next/router';
import { Container, Box, Typography, Button, Grid, TextField, Paper, CircularProgress, Snackbar, Alert } from '@mui/material';
import API from '../src/lib/api';
import TopNav from '../src/components/TopNav';
import TaskCard from '../src/components/TaskCard';
import TaskDialog from '../src/components/TaskDialog';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const fetchProfile = async () => {
    try {
      const res = await API.get('/users/me');
      setProfile(res.data);
    } catch (err) {
      localStorage.removeItem('token');
      Router.push('/login');
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks', { params: { q } });
      setTasks(res.data);
    } catch (err) {
      setSnack({ open: true, message: 'Failed to load tasks', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) Router.push('/login');
    else {
      Promise.all([fetchProfile(), fetchTasks()]);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    Router.push('/login');
  };

  const handleCreated = (task) => {
    setTasks(prev => [task, ...prev]);
    setOpenDialog(false);
    setSnack({ open: true, message: 'Task created', severity: 'success' });
  };

  const handleUpdated = (task) => {
    setTasks(prev => prev.map(t => t._id === task._id ? task : t));
    setSnack({ open: true, message: 'Task updated', severity: 'success' });
  };

  const handleDeleted = (id) => {
    setTasks(prev => prev.filter(t => t._id !== id));
    setSnack({ open: true, message: 'Task deleted', severity: 'info' });
  };

  return (
    <>
      <TopNav name={profile?.name || ''} onLogout={logout} onCreate={() => setOpenDialog(true)} />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>Dashboard</Typography>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs>
              <TextField placeholder="Search tasks..." value={q} onChange={(e) => setQ(e.target.value)} fullWidth />
            </Grid>
            <Grid item>
              <Button variant="contained" onClick={fetchTasks}>Search</Button>
            </Grid>
          </Grid>
        </Paper>

        {loading ? <Box sx={{ display: 'flex', justifyContent:'center', mt:6 }}><CircularProgress /></Box> : (
          <Grid container spacing={2}>
            {tasks.length === 0 ? <Grid item xs={12}><Typography>No tasks</Typography></Grid> : tasks.map(task => (
              <Grid item xs={12} md={6} key={task._id}>
                <TaskCard task={task} onUpdated={handleUpdated} onDeleted={handleDeleted} />
              </Grid>
            ))}
          </Grid>
        )}

        <TaskDialog open={openDialog} onClose={() => setOpenDialog(false)} onCreated={handleCreated} />

        <Snackbar open={snack.open} autoHideDuration={3000} onClose={() => setSnack({ ...snack, open: false })}>
          <Alert onClose={() => setSnack({ ...snack, open: false })} severity={snack.severity} sx={{ width: '100%' }}>
            {snack.message}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
}
