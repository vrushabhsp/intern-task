import { Card, CardContent, CardActions, Typography, Button, Checkbox, Box } from '@mui/material';
import API from '../lib/api';

export default function TaskCard({ task, onUpdated, onDeleted }) {
  const toggle = async () => {
    try {
      const res = await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      onUpdated(res.data);
    } catch (err) { console.error(err); }
  };

  const del = async () => {
    try {
      await API.delete(`/tasks/${task._id}`);
      onDeleted(task._id);
    } catch (err) { console.error(err); }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display:'flex', alignItems:'center' }}>
          <Checkbox checked={task.completed} onChange={toggle} />
          <Box>
            <Typography variant="h6" sx={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</Typography>
            <Typography variant="body2" color="text.secondary">{task.description}</Typography>
          </Box>
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={toggle}>{task.completed ? 'Mark Incomplete' : 'Complete'}</Button>
        <Button size="small" color="error" onClick={del}>Delete</Button>
      </CardActions>
    </Card>
  );
}
