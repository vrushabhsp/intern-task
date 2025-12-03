import Link from 'next/link';
import { Container, Box, Typography, Button, Grid, Paper } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ mt: 6 }}>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom>
            Welcome to the Task Manager
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            A simple scalable scaffold built with Next.js, Material UI and a Node/Express backend.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Link href="/register" passHref><Button variant="contained" sx={{ mr: 2 }}>Get Started</Button></Link>
            <Link href="/login" passHref><Button variant="outlined">Login</Button></Link>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h6">Features</Typography>
            <ul>
              <li>JWT Auth (register / login)</li>
              <li>Protected Dashboard</li>
              <li>CRUD Tasks with search & filters</li>
              <li>Production-ready Next.js + MUI setup</li>
            </ul>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
