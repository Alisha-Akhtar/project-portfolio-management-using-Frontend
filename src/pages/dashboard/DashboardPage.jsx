import { Grid, Typography, Box } from '@mui/material';
import FolderCopyRoundedIcon from '@mui/icons-material/FolderCopyRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import PauseCircleRoundedIcon from '@mui/icons-material/PauseCircleRounded';
import AppBreadcrumbs from '../../components/common/AppBreadcrumbs';
import LoadingState from '../../components/common/LoadingState';
import SummaryCard from '../../components/dashboard/SummaryCard';
import ProjectsByCategoryChart from '../../components/charts/ProjectsByCategoryChart';
import ProjectsByStatusChart from '../../components/charts/ProjectsByStatusChart';
import { useProjects } from '../../context/ProjectContext';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { stats, isLoading } = useProjects();
  const { user } = useAuth();

  return (
    <Box>
      <AppBreadcrumbs items={[{ label: 'Dashboard' }]} />

      <Typography variant="h4" gutterBottom>
        Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Here's an overview of your project portfolio.
      </Typography>

      {isLoading ? (
        <LoadingState variant="cards" />
      ) : (
        <Grid container spacing={2.5} sx={{ mb: 1 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <SummaryCard icon={FolderCopyRoundedIcon} label="Total Projects" value={stats.total} color="primary" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <SummaryCard icon={CheckCircleRoundedIcon} label="Completed" value={stats.completed} color="success" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <SummaryCard icon={AutorenewRoundedIcon} label="In Progress" value={stats.inProgress} color="info" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <SummaryCard icon={PauseCircleRoundedIcon} label="On Hold" value={stats.onHold} color="warning" />
          </Grid>
        </Grid>
      )}

      <Grid container spacing={2.5} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          {isLoading ? <LoadingState variant="table" rows={3} /> : <ProjectsByCategoryChart categoryCounts={stats.categoryCounts} />}
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          {isLoading ? (
            <LoadingState variant="table" rows={3} />
          ) : (
            <ProjectsByStatusChart completed={stats.completed} inProgress={stats.inProgress} onHold={stats.onHold} />
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
