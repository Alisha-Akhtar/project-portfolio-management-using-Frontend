import { Box, Paper, Typography, Stack, Chip, Grid, Button, Divider, Link } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import AppBreadcrumbs from '../../components/common/AppBreadcrumbs';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';
import StatusChip from '../../components/common/StatusChip';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import { useProjects } from '../../context/ProjectContext';

function DetailField({ label, children }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </Typography>
      <Box sx={{ mt: 0.5 }}>{children}</Box>
    </Box>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProjectById, isLoading } = useProjects();

  const project = getProjectById(id);

  if (isLoading) {
    return <LoadingState variant="spinner" label="Loading project…" />;
  }

  if (!project) {
    return (
      <Box>
        <AppBreadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Projects', to: '/projects' }, { label: 'Not Found' }]} />
        <Paper sx={{ p: 4 }}>
          <EmptyState
            icon={SearchOffRoundedIcon}
            title="Project not found"
            description="This project may have been deleted or the link is incorrect."
            actionLabel="Back to Projects"
            onAction={() => navigate('/projects')}
          />
        </Paper>
      </Box>
    );
  }

  const formatDate = (date) => (date ? new Date(date).toLocaleDateString() : '—');

  return (
    <Box>
      <AppBreadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      <Button
        startIcon={<ArrowBackRoundedIcon />}
        onClick={() => navigate('/projects')}
        color="inherit"
        sx={{ mb: 2 }}
      >
        Back to Projects
      </Button>

      <Paper sx={{ p: { xs: 3, sm: 4 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'flex-start' }} spacing={2} sx={{ mb: 3 }}>
          <Box>
            <Typography variant="overline" color="text.secondary">
              {project.category}
            </Typography>
            <Typography variant="h4">{project.title}</Typography>
          </Box>
          <StatusChip status={project.status} size="medium" />
        </Stack>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {project.description}
        </Typography>

        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={4}>
          <Grid size={12}>
            <DetailField label="Tech Stack">
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {project.techStack.map((tech) => (
                  <Chip key={tech} label={tech} color="primary" variant="outlined" size="small" />
                ))}
              </Stack>
            </DetailField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailField label="Start Date">
              <Typography variant="body1">{formatDate(project.startDate)}</Typography>
            </DetailField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailField label="End Date">
              <Typography variant="body1">{formatDate(project.endDate)}</Typography>
            </DetailField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailField label="Repository">
              {project.repoLink ? (
                <Link href={project.repoLink} target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                  <GitHubIcon fontSize="small" /> View Repository
                </Link>
              ) : (
                <Typography variant="body2" color="text.secondary">Not provided</Typography>
              )}
            </DetailField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailField label="Live Demo">
              {project.demoLink ? (
                <Link href={project.demoLink} target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                  <OpenInNewRoundedIcon fontSize="small" /> View Demo
                </Link>
              ) : (
                <Typography variant="body2" color="text.secondary">Not provided</Typography>
              )}
            </DetailField>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
