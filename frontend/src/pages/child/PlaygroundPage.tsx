import { useEffect, useState } from 'react';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useChild } from '../../context/ChildContext';
import { getPlaygrounds, runPlayground } from '../../api/playground.api';

export const PlaygroundPage = () => {
  const { state } = useChild();
  const [playgrounds, setPlaygrounds] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [inputs, setInputs] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!state.activeChild) return;
      const data = await getPlaygrounds(state.activeChild.id);
      setPlaygrounds(data);
      setSelected(data[0]);
    };
    load();
  }, [state.activeChild]);

  const toggleInput = (value: string) => {
    setInputs((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const handleRun = async () => {
    if (!selected || !state.activeChild) return;
    setLoading(true);
    const response = await runPlayground(selected.id, {
      childId: state.activeChild.id,
      datasetKey: selected.datasetKey,
      selectedInputs: inputs,
      parameters: { trainingSize: 20 }
    });
    setResult(response.results);
    setLoading(false);
  };

  return (
    <PageLayout title="AI Playground" description="Train a mini AI with safe, guided data.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Pick a dataset</h2>
          <div className="mt-4 flex flex-col gap-3">
            {playgrounds.map((playground) => (
              <button
                key={playground.id}
                className={`rounded-2xl border px-4 py-3 text-left ${
                  selected?.id === playground.id ? 'border-sky-500 bg-sky-50' : 'border-sky-100'
                }`}
                onClick={() => {
                  setSelected(playground);
                  setInputs([]);
                  setResult(null);
                }}
              >
                <p className="text-base font-semibold text-sky-900">{playground.title}</p>
                <p className="text-sm text-sky-600">{playground.description}</p>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-sky-900">Train the model</h2>
          <p className="mt-2 text-sm text-sky-600">Choose labels and see how the AI learns.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(selected?.configJson?.labels ?? ['cat', 'dog']).map((label: string) => (
              <button
                key={label}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  inputs.includes(label) ? 'bg-sky-500 text-white' : 'bg-sky-100 text-sky-700'
                }`}
                onClick={() => toggleInput(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <Button className="mt-6" onClick={handleRun} disabled={loading || inputs.length === 0}>
            {loading ? 'Training...' : 'Train AI'}
          </Button>
          {result && (
            <div className="mt-6 rounded-2xl bg-sunshine-100 px-4 py-4">
              <p className="text-sm font-semibold text-sky-900">Accuracy: {(result.accuracy * 100).toFixed(0)}%</p>
              <p className="mt-2 text-sm text-sky-700">{result.explanation}</p>
            </div>
          )}
        </Card>
      </div>
    </PageLayout>
  );
};
