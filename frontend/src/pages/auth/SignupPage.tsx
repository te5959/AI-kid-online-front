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
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  country: z.string().min(2)
});

type FormValues = z.infer<typeof schema>;

export const SignupPage = () => {
  const { signup } = useAuth();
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
      await signup(values);
      navigate('/children');
    } catch (err) {
      setError('Signup failed. Please try again with a different email.');
    }
  };

  return (
    <PageLayout title="Create a parent account" description="Start your child's safe AI adventure.">
      <Card className="max-w-xl">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField label="Full name" {...register('fullName')} error={errors.fullName?.message} />
          <InputField label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <InputField label="Password" type="password" {...register('password')} error={errors.password?.message} />
          <InputField label="Country" {...register('country')} error={errors.country?.message} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create account'}
          </Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/login')}>
            Already have an account? Log in.
          </Button>
        </form>
      </Card>
    </PageLayout>
  );
};
