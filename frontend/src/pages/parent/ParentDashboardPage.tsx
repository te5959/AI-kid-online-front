import { useEffect, useState } from 'react';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { listChildren, getChildDashboard } from '../../api/children.api';
import { apiClient } from '../../api/axios';

export const ParentDashboardPage = () => {
  const [children, setChildren] = useState<any[]>([]);
  const [settings, setSettings] = useState({ dailyLimitMinutes: 45, requireLessonApproval: true, notificationsEnabled: true });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const childrenData = await listChildren();
      const enriched = await Promise.all(
        childrenData.map(async (child: any) => ({
          ...child,
          dashboard: await getChildDashboard(child.id)
        }))
      );
      setChildren(enriched);
    };
    load();
  }, []);

  const saveSettings = async () => {
    setLoading(true);
    await apiClient.patch('/parents/me/settings', settings);
    setLoading(false);
  };

  return (
    <PageLayout title="Parent dashboard" description="See progress and set healthy limits.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Family progress</h2>
          <div className="mt-4 flex flex-col gap-3">
            {children.map((child) => (
              <div key={child.id} className="rounded-2xl border border-sky-100 px-4 py-3">
                <p className="text-base font-semibold text-sky-900">{child.nickname}</p>
                <p className="text-sm text-sky-600">XP {child.dashboard?.xp ?? 0} · Level {child.dashboard?.level ?? 1}</p>
                <p className="text-sm text-sky-600">Progress {child.dashboard?.progressPercent ?? 0}%</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Screen-time controls</h2>
          <div className="mt-4 flex flex-col gap-3">
            <label className="text-sm font-semibold text-sky-700">
              Daily limit (minutes)
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-sky-100 px-4 py-3"
                value={settings.dailyLimitMinutes}
                onChange={(event) =>
                  setSettings((prev) => ({ ...prev, dailyLimitMinutes: Number(event.target.value) }))
                }
              />
            </label>
            <label className="flex items-center gap-3 text-sm font-semibold text-sky-700">
              <input
                type="checkbox"
                checked={settings.requireLessonApproval}
                onChange={(event) =>
                  setSettings((prev) => ({ ...prev, requireLessonApproval: event.target.checked }))
                }
              />
              Require lesson approval
            </label>
            <label className="flex items-center gap-3 text-sm font-semibold text-sky-700">
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(event) =>
                  setSettings((prev) => ({ ...prev, notificationsEnabled: event.target.checked }))
                }
              />
              Enable reminders
            </label>
            <Button onClick={saveSettings} disabled={loading}>
              {loading ? 'Saving...' : 'Save settings'}
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};
