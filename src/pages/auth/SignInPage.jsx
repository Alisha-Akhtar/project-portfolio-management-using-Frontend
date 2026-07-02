import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, Button, Alert, Typography, Link } from '@mui/material';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AuthLayout from '../../components/layout/AuthLayout';
import FormTextField from '../../components/forms/FormTextField';
import { signInSchema } from '../../schemas/authSchema';
import { useAuth } from '../../context/AuthContext';

export default function SignInPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (data) => {
    setServerError('');
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = signIn(data);
    setIsSubmitting(false);

    if (!result.success) {
      setServerError(result.message);
      return;
    }
    enqueueSnackbar(`Welcome back!`, { variant: 'success' });
    const redirectTo = location.state?.from?.pathname || '/dashboard';
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your dashboard">
      <FormProvider {...methods}>
        <Stack component="form" spacing={2.5} onSubmit={methods.handleSubmit(onSubmit)} noValidate>
          {serverError && <Alert severity="error">{serverError}</Alert>}
          <FormTextField name="email" label="Email Address" type="email" autoComplete="email" />
          <FormTextField name="password" label="Password" type="password" autoComplete="current-password" />
          <Button type="submit" variant="contained" size="large" loading={isSubmitting} loadingPosition="start">
            Sign In
          </Button>
          <Typography variant="body2" textAlign="center" color="text.secondary">
            Don&apos;t have an account?{' '}
            <Link component={RouterLink} to="/signup" fontWeight={600}>
              Create one
            </Link>
          </Typography>
        </Stack>
      </FormProvider>
    </AuthLayout>
  );
}
