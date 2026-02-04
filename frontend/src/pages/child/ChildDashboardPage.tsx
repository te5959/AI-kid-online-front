import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/progress/ProgressBar';
import { useChild } from '../../context/ChildContext';
import { getChildDashboard } from '../../api/children.api';
import { getLessons } from '../../api/lessons.api';

export const ChildDashboardPage = () => {
  const { state } = useChild();
  const [dashboard, setDashboard] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!state.activeChild) return;
    const load = async () => {
      const summary = await getChildDashboard(state.activeChild!.id);
      const lessonList = await getLessons(state.activeChild!.id);
      setDashboard(summary);
      setLessons(lessonList);
    };
    load();
  }, [state.activeChild]);

  if (!state.activeChild) {
    return (
      <PageLayout title="Pick a profile" description="Choose a child profile first.">
        <Button onClick={() => navigate('/children')}>Go to profiles</Button>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title={`Welcome back, ${state.activeChild.nickname}!`}
      description="Here is today's progress and next adventure."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Your progress</h2>
          <div className="mt-4 flex flex-col gap-4">
            <ProgressBar value={dashboard?.progressPercent ?? 0} label="Learning path" />
            <div className="flex items-center justify-between rounded-2xl bg-sky-100 px-4 py-3">
              <span className="text-sm font-semibold text-sky-700">XP</span>
              <span className="text-lg font-bold text-sky-900">{dashboard?.xp ?? 0}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-sunshine-100 px-4 py-3">
              <span className="text-sm font-semibold text-sky-700">Level</span>
              <span className="text-lg font-bold text-sky-900">{dashboard?.level ?? 1}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-sky-100 px-4 py-3">
              <span className="text-sm font-semibold text-sky-700">Streak</span>
              <span className="text-lg font-bold text-sky-900">{dashboard?.currentStreak ?? 0} days</span>
            </div>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Continue learning</h2>
          <p className="mt-2 text-sm text-sky-600">Pick the next lesson below.</p>
          <div className="mt-4 flex flex-col gap-3">
            {lessons.map((lesson) => (
              <button
                key={lesson.id}
                className="flex items-center justify-between rounded-2xl border border-sky-100 px-4 py-4 text-left hover:bg-sky-50"
                onClick={() => navigate(`/child/lesson/${lesson.id}`)}
              >
                <div>
                  <p className="text-base font-semibold text-sky-900">{lesson.title}</p>
                  <p className="text-sm text-sky-600">{lesson.summary}</p>
                </div>
                <span className="rounded-full bg-sunshine-200 px-3 py-1 text-xs font-semibold text-sky-900">
                  Start
                </span>
              </button>
            ))}
          </div>
          <Button className="mt-6" variant="secondary" onClick={() => navigate('/child/playground')}>
            Try AI Playground
          </Button>
        </Card>
      </div>
    </PageLayout>
  );
};
