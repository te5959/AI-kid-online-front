import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { InputField } from '../../components/ui/InputField';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

type FormValues = z.infer<typeof schema>;

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    try {
      await login(values.email, values.password);
      navigate('/children');
    } catch (err) {
      setError('We could not log you in. Please check your email and password.');
    }
  };

  return (
    <PageLayout title="Welcome back" description="Log in to guide your child's AI journey.">
      <Card className="max-w-xl">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <InputField label="Password" type="password" {...register('password')} error={errors.password?.message} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/signup')}>
            New here? Create a parent account.
          </Button>
        </form>
      </Card>
    </PageLayout>
  );
};
