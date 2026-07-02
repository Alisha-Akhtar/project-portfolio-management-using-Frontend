import { useMemo, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, IconButton, Tooltip, Chip, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StatusChip from '../common/StatusChip';
import EmptyState from '../common/EmptyState';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import FolderOffRoundedIcon from '@mui/icons-material/FolderOffRounded';

export default function ProjectsDataGrid({ rows, searchTerm, onDeleteRequest, isEmptySource }) {
  const navigate = useNavigate();
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 8 });

  const columns = useMemo(
    () => [
      {
        field: 'title',
        headerName: 'Title',
        flex: 1.4,
        minWidth: 180,
      },
      {
        field: 'category',
        headerName: 'Category',
        flex: 1,
        minWidth: 150,
      },
      {
        field: 'techStack',
        headerName: 'Tech Stack',
        flex: 1.6,
        minWidth: 220,
        sortable: false,
        renderCell: (params) => (
          <Stack direction="row" spacing={0.5} sx={{ overflow: 'hidden', py: 1 }}>
            {(params.value || []).slice(0, 3).map((tech) => (
              <Chip key={tech} label={tech} size="small" variant="outlined" />
            ))}
            {(params.value || []).length > 3 && (
              <Chip label={`+${params.value.length - 3}`} size="small" variant="outlined" />
            )}
          </Stack>
        ),
      },
      {
        field: 'status',
        headerName: 'Status',
        flex: 0.9,
        minWidth: 130,
        renderCell: (params) => <StatusChip status={params.value} />,
      },
      {
        field: 'startDate',
        headerName: 'Start Date',
        flex: 0.9,
        minWidth: 120,
        valueFormatter: (value) => (value ? new Date(value).toLocaleDateString() : '—'),
      },
      {
        field: 'actions',
        headerName: 'Actions',
        flex: 0.7,
        minWidth: 110,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <Box>
            <Tooltip title="View details">
              <IconButton size="small" onClick={() => navigate(`/projects/${params.row.id}`)}>
                <VisibilityRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete project">
              <IconButton size="small" color="error" onClick={() => onDeleteRequest(params.row)}>
                <DeleteOutlineRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        ),
      },
    ],
    [navigate, onDeleteRequest]
  );

  const noRowsOverlay = () => {
    if (isEmptySource) {
      return (
        <EmptyState
          icon={FolderOffRoundedIcon}
          title="No projects yet"
          description="Create your first project to see it listed here."
        />
      );
    }
    return (
      <EmptyState
        icon={SearchOffRoundedIcon}
        title="No matching projects"
        description={searchTerm ? `Nothing matches "${searchTerm}". Try a different search term.` : 'Try adjusting your filters.'}
      />
    );
  };

  return (
    <Box sx={{ width: '100%' }}>
      <DataGrid
        autoHeight
        rows={rows}
        columns={columns}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[8, 16, 24]}
        disableRowSelectionOnClick
        rowHeight={64}
        slots={{ noRowsOverlay }}
        sx={{
          border: 'none',
          '& .MuiDataGrid-columnHeaders': {
            bgcolor: 'background.paper',
          },
          '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
            outline: 'none',
          },
        }}
      />
    </Box>
  );
}
