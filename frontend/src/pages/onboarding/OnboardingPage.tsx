import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageLayout } from '../../components/layout/PageLayout';

export const OnboardingPage = () => {
  const navigate = useNavigate();

  return (
    <PageLayout
      title="BrightByte AI"
      description="A safe, joyful way for kids to explore Artificial Intelligence with parent guidance."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-bold text-sky-900">For Parents</h2>
          <p className="mt-3 text-sm text-sky-700">
            You stay in control with screen-time limits, lesson approvals, and progress summaries. No ads. No tracking.
          </p>
          <Button className="mt-6" onClick={() => navigate('/signup')}>Create Parent Account</Button>
        </Card>
        <Card>
          <h2 className="text-xl font-bold text-sky-900">For Kids</h2>
          <p className="mt-3 text-sm text-sky-700">
            Learn AI through short stories, colorful visuals, and hands-on experiments designed for ages 8–14.
          </p>
          <Button variant="secondary" className="mt-6" onClick={() => navigate('/login')}>
            I Already Have an Account
          </Button>
        </Card>
      </div>
    </PageLayout>
  );
};
