import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { getLesson } from '../../api/lessons.api';
import { updateLessonProgress } from '../../api/progress.api';
import { useChild } from '../../context/ChildContext';

export const LessonPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { state } = useChild();
  const [lesson, setLesson] = useState<any>(null);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const load = async () => {
      if (!lessonId) return;
      const data = await getLesson(lessonId);
      setLesson(data);
      if (state.activeChild) {
        await updateLessonProgress(lessonId, {
          childId: state.activeChild.id,
          status: 'started',
          timeSpentSeconds: 30
        });
      }
    };
    load();
  }, [lessonId, state.activeChild]);

  if (!lesson) {
    return (
      <PageLayout title="Loading lesson" description="Getting your story ready..."></PageLayout>
    );
  }

  const sections = lesson.contentJson?.sections ?? [];
  const section = sections[stepIndex];

  return (
    <PageLayout title={lesson.title} description={lesson.summary}>
      <Card>
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-sky-900">{section?.heading ?? 'Lesson time!'}</h2>
          <p className="text-base text-sky-700">{section?.body ?? 'Let\'s explore AI together.'}</p>
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            >
              Back
            </Button>
            {stepIndex < sections.length - 1 ? (
              <Button onClick={() => setStepIndex((prev) => prev + 1)}>Next</Button>
            ) : (
              <Button onClick={() => navigate(`/child/quiz/${lessonId}`)}>Take the quiz</Button>
            )}
          </div>
        </div>
      </Card>
    </PageLayout>
  );
};
