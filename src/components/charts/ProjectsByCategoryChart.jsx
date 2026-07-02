import { useTheme } from '@mui/material/styles';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import EmptyState from '../common/EmptyState';
import DonutLargeRoundedIcon from '@mui/icons-material/DonutLargeRounded';

export default function ProjectsByCategoryChart({ categoryCounts = {} }) {
  const theme = useTheme();
  const chartColors = [
    theme.palette.primary.main,
    theme.palette.info.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.secondary.main,
  ];

  const data = Object.entries(categoryCounts).map(([label, value], index) => ({
    id: index,
    label,
    value,
    color: chartColors[index % chartColors.length],
  }));

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          Projects per Category
        </Typography>
        {data.length === 0 ? (
          <EmptyState icon={DonutLargeRoundedIcon} title="No category data" description="Add a project to see this chart populate." />
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <PieChart
              series={[
                {
                  data,
                  innerRadius: 45,
                  outerRadius: 100,
                  paddingAngle: 2,
                  cornerRadius: 4,
                  highlightScope: { faded: 'global', highlighted: 'item' },
                },
              ]}
              height={280}
              slotProps={{ legend: { direction: 'vertical', position: { vertical: 'middle', horizontal: 'end' } } }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
