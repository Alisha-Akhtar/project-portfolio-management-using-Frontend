import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, Button, Alert, Typography, Link } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AuthLayout from '../../components/layout/AuthLayout';
import FormTextField from '../../components/forms/FormTextField';
import { signUpSchema } from '../../schemas/authSchema';
import { useAuth } from '../../context/AuthContext';

export default function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (data) => {
    setServerError('');
    setIsSubmitting(true);
    // simulate network latency for a realistic loading state
    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = signUp(data);
    setIsSubmitting(false);

    if (!result.success) {
      setServerError(result.message);
      return;
    }
    enqueueSnackbar('Account created successfully. Please sign in.', { variant: 'success' });
    navigate('/signin', { replace: true });
  };

  return (
    <AuthLayout title="Create your account" subtitle="Start managing your project portfolio">
      <FormProvider {...methods}>
        <Stack component="form" spacing={2.5} onSubmit={methods.handleSubmit(onSubmit)} noValidate>
          {serverError && <Alert severity="error">{serverError}</Alert>}
          <FormTextField name="name" label="Full Name" autoComplete="name" />
          <FormTextField name="email" label="Email Address" type="email" autoComplete="email" />
          <FormTextField name="password" label="Password" type="password" autoComplete="new-password" />
          <FormTextField name="confirmPassword" label="Confirm Password" type="password" autoComplete="new-password" />
          <Button type="submit" variant="contained" size="large" loading={isSubmitting} loadingPosition="start">
            Create Account
          </Button>
          <Typography variant="body2" textAlign="center" color="text.secondary">
            Already have an account?{' '}
            <Link component={RouterLink} to="/signin" fontWeight={600}>
              Sign in
            </Link>
          </Typography>
        </Stack>
      </FormProvider>
    </AuthLayout>
  );
}
