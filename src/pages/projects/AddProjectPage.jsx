import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Stack,
  Button,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AppBreadcrumbs from '../../components/common/AppBreadcrumbs';
import StepOneDetails from './steps/StepOneDetails';
import StepTwoTechStatus from './steps/StepTwoTechStatus';
import StepThreeReview from './steps/StepThreeReview';
import {
  projectStepOneSchema,
  projectStepTwoSchema,
  projectFullSchema,
  projectDefaultValues,
} from '../../schemas/projectSchema';
import { useProjects } from '../../context/ProjectContext';
import { STORAGE_KEYS } from '../../utils/storageKeys';
import { getItem, setItem, removeItem } from '../../utils/localStorage';

const steps = ['Project Details', 'Tech & Status', 'Review & Submit'];
const stepSchemas = [projectStepOneSchema, projectStepTwoSchema, null];

export default function AddProjectPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addProject } = useProjects();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  // Restore an in-progress draft (autosave bonus feature) if one exists.
  const draft = getItem(STORAGE_KEYS.DRAFT_PROJECT_FORM, null);

  const methods = useForm({
    // A single resolver validates the whole (eventual) shape. Per-step
    // navigation below only *surfaces* errors for that step's fields via
    // trigger(), so earlier steps aren't blocked by later, still-empty ones.
    resolver: zodResolver(projectFullSchema),
    defaultValues: draft
      ? { ...projectDefaultValues, ...draft, startDate: draft.startDate ? new Date(draft.startDate) : null, endDate: draft.endDate ? new Date(draft.endDate) : null }
      : projectDefaultValues,
    mode: 'onBlur',
  });

  const { watch, trigger, handleSubmit, getValues } = methods;

  // Autosave the draft to localStorage on every change.
  useEffect(() => {
    const subscription = watch((values) => {
      setItem(STORAGE_KEYS.DRAFT_PROJECT_FORM, values);
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const stepFieldNames = [
    ['category', 'title', 'description'],
    ['techStack', 'status', 'startDate', 'endDate', 'repoLink', 'demoLink'],
    [],
  ];

  const handleNext = async () => {
    const schema = stepSchemas[activeStep];
    if (schema) {
      const values = getValues();
      const result = schema.safeParse(values);
      if (!result.success) {
        // Surface field errors through RHF's own validation for consistent UI.
        await trigger(stepFieldNames[activeStep]);
        return;
      }
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    addProject(data);
    removeItem(STORAGE_KEYS.DRAFT_PROJECT_FORM);
    setIsSubmitting(false);
    enqueueSnackbar('Project created successfully!', { variant: 'success' });
    navigate('/projects');
  };

  return (
    <Box>
      <AppBreadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Projects', to: '/projects' },
          { label: 'Add' },
        ]}
      />

      <Typography variant="h4" gutterBottom>
        Add Project
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Fill out the steps below to add a new project to your portfolio.
      </Typography>

      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <FormProvider {...methods}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {activeStep === 0 && <StepOneDetails />}
            {activeStep === 1 && <StepTwoTechStatus />}
            {activeStep === 2 && <StepThreeReview />}

            <Stack direction="row" justifyContent="space-between" sx={{ mt: 4 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0 || isSubmitting}
                color="inherit"
              >
                Back
              </Button>

              {activeStep < steps.length - 1 ? (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button type="submit" variant="contained" loading={isSubmitting} loadingPosition="start">
                  Submit Project
                </Button>
              )}
            </Stack>
          </Box>
        </FormProvider>
      </Paper>
    </Box>
  );
}
