import { useMemo, useState, useCallback } from 'react';
import { Box, Typography, Stack, TextField, Button, InputAdornment, Paper } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AppBreadcrumbs from '../../components/common/AppBreadcrumbs';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ProjectsDataGrid from '../../components/tables/ProjectsDataGrid';
import { useProjects } from '../../context/ProjectContext';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import FolderOffRoundedIcon from '@mui/icons-material/FolderOffRounded';

export default function ProjectsPage() {
  const { projects, isLoading, deleteProject } = useProjects();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebouncedValue(searchInput, 350);
  const [pendingDelete, setPendingDelete] = useState(null);

  const filteredRows = useMemo(() => {
    if (!debouncedSearch.trim()) return projects;
    const term = debouncedSearch.trim().toLowerCase();
    return projects.filter((p) => p.title.toLowerCase().includes(term));
  }, [projects, debouncedSearch]);

  const handleDeleteRequest = useCallback((row) => setPendingDelete(row), []);

  const confirmDelete = () => {
    deleteProject(pendingDelete.id);
    enqueueSnackbar(`"${pendingDelete.title}" was deleted.`, { variant: 'info' });
    setPendingDelete(null);
  };

  return (
    <Box>
      <AppBreadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Projects' }]} />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4">Projects</Typography>
          <Typography variant="body2" color="text.secondary">
            Browse, search, and manage every project in your portfolio.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => navigate('/projects/new')}
        >
          Add Project
        </Button>
      </Stack>

      <Paper sx={{ p: { xs: 2, sm: 2.5 } }}>
        <TextField
          fullWidth
          placeholder="Search projects by title…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          sx={{ mb: 2.5, maxWidth: 420 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        {isLoading ? (
          <LoadingState variant="table" rows={6} />
        ) : projects.length === 0 ? (
          <EmptyState
            icon={FolderOffRoundedIcon}
            title="No projects yet"
            description="Your portfolio is empty. Add your first project to get started."
            actionLabel="Add Project"
            onAction={() => navigate('/projects/new')}
          />
        ) : (
          <ProjectsDataGrid
            rows={filteredRows}
            searchTerm={debouncedSearch}
            onDeleteRequest={handleDeleteRequest}
            isEmptySource={projects.length === 0}
          />
        )}
      </Paper>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this project?"
        description={`"${pendingDelete?.title}" will be permanently removed from your portfolio. This cannot be undone.`}
        confirmLabel="Delete"
        confirmColor="error"
        onConfirm={confirmDelete}
        onClose={() => setPendingDelete(null)}
      />
    </Box>
  );
}
