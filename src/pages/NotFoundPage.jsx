import { Box, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SentimentDissatisfiedRoundedIcon from '@mui/icons-material/SentimentDissatisfiedRounded';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
      }}
    >
      <Stack spacing={2} alignItems="center" textAlign="center">
        <SentimentDissatisfiedRoundedIcon sx={{ fontSize: 72, color: 'primary.main' }} />
        <Typography variant="h2">404</Typography>
        <Typography variant="h6" color="text.secondary">
          This page doesn&apos;t exist.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 380 }}>
          The page you're looking for may have been moved or the link is incorrect.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/dashboard')} sx={{ mt: 1 }}>
          Back to Dashboard
        </Button>
      </Stack>
    </Box>
  );
}
