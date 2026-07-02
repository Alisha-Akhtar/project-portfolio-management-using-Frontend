import { Box, Paper, Stack, Typography, Avatar } from '@mui/material';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
        py: 6,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          width: '100%',
          maxWidth: 440,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
        }}
      >
        <Stack spacing={0.5} alignItems="center" sx={{ mb: 4 }}>
          <Avatar
            variant="rounded"
            sx={{ bgcolor: 'primary.main', width: 48, height: 48, borderRadius: 2.5, mb: 1 }}
          >
            <WorkspacePremiumRoundedIcon />
          </Avatar>
          <Typography variant="h5" fontWeight={700} textAlign="center">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" textAlign="center">
              {subtitle}
            </Typography>
          )}
        </Stack>
        {children}
      </Paper>
    </Box>
  );
}
