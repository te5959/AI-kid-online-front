import { useEffect, useState } from 'react';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';
import { useChild } from '../../context/ChildContext';
import { createChild } from '../../api/children.api';
import { useNavigate } from 'react-router-dom';

const avatarOptions = ['astronaut-1', 'robot-1', 'explorer-1', 'rocket-1'];

export const ChildSelectionPage = () => {
  const { state, refreshChildren, selectChild } = useChild();
  const [formState, setFormState] = useState({ nickname: '', ageRange: '8-10', avatarKey: avatarOptions[0] });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    refreshChildren();
  }, []);

  const handleCreate = async () => {
    setLoading(true);
    const child = await createChild(formState);
    await refreshChildren();
    selectChild(child);
    setLoading(false);
    navigate('/child/dashboard');
  };

  return (
    <PageLayout title="Choose a learner" description="Pick a profile or create a new one.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Create a child profile</h2>
          <div className="mt-4 flex flex-col gap-3">
            <InputField
              label="Nickname"
              value={formState.nickname}
              onChange={(event) => setFormState((prev) => ({ ...prev, nickname: event.target.value }))}
            />
            <label className="text-sm font-semibold text-sky-700">
              Age range
              <select
                className="mt-2 rounded-2xl border border-sky-100 px-4 py-3"
                value={formState.ageRange}
                onChange={(event) => setFormState((prev) => ({ ...prev, ageRange: event.target.value }))}
              >
                <option value="8-10">8-10</option>
                <option value="11-12">11-12</option>
                <option value="13-14">13-14</option>
              </select>
            </label>
            <label className="text-sm font-semibold text-sky-700">
              Avatar
              <select
                className="mt-2 rounded-2xl border border-sky-100 px-4 py-3"
                value={formState.avatarKey}
                onChange={(event) => setFormState((prev) => ({ ...prev, avatarKey: event.target.value }))}
              >
                {avatarOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <Button onClick={handleCreate} disabled={loading || !formState.nickname}>
              {loading ? 'Creating...' : 'Create profile'}
            </Button>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Existing profiles</h2>
          <div className="mt-4 flex flex-col gap-3">
            {state.children.length === 0 && <p className="text-sm text-sky-600">No profiles yet.</p>}
            {state.children.map((child) => (
              <button
                key={child.id}
                className="flex items-center justify-between rounded-2xl border border-sky-100 px-4 py-4 text-left hover:bg-sky-50"
                onClick={() => {
                  selectChild(child);
                  navigate('/child/dashboard');
                }}
              >
                <div>
                  <p className="text-base font-semibold text-sky-900">{child.nickname}</p>
                  <p className="text-sm text-sky-600">Age {child.ageRange}</p>
                </div>
                <span className="rounded-full bg-sunshine-200 px-3 py-1 text-xs font-semibold text-sky-900">
                  {child.avatarKey}
                </span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};
