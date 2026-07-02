import { Box, Paper, Typography, Stack, Avatar, Grid, Divider } from '@mui/material';
import AppBreadcrumbs from '../../components/common/AppBreadcrumbs';
import { useAuth } from '../../context/AuthContext';
import { useProjects } from '../../context/ProjectContext';

function ProfileField({ label, value }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </Typography>
      <Typography variant="body1" sx={{ mt: 0.5 }}>
        {value}
      </Typography>
    </Box>
  );
}

export default function ProfilePage() {
  const { user } = useAuth();
  const { stats } = useProjects();

  const initials = user?.name
    ?.split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <Box>
      <AppBreadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Profile' }]} />

      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Your account information. Read-only.
      </Typography>

      <Paper sx={{ p: { xs: 3, sm: 4 }, maxWidth: 560 }}>
        <Stack direction="row" spacing={2.5} alignItems="center" sx={{ mb: 4 }}>
          <Avatar sx={{ width: 64, height: 64, bgcolor: 'secondary.main', color: 'secondary.contrastText', fontSize: '1.5rem', fontWeight: 700 }}>
            {initials}
          </Avatar>
          <Box>
            <Typography variant="h6">{user?.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {stats.total} project{stats.total === 1 ? '' : 's'} in portfolio
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid size={12}>
            <ProfileField label="Full Name" value={user?.name} />
          </Grid>
          <Grid size={12}>
            <ProfileField label="Email Address" value={user?.email} />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
