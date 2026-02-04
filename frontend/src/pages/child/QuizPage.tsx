import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { getLesson } from '../../api/lessons.api';
import { submitQuiz, updateLessonProgress } from '../../api/progress.api';
import { useChild } from '../../context/ChildContext';

export const QuizPage = () => {
  const { lessonId } = useParams();
  const { state } = useChild();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!lessonId) return;
      const lesson = await getLesson(lessonId);
      setQuiz(lesson.quiz?.quizJson ?? null);
    };
    load();
  }, [lessonId]);

  if (!quiz) {
    return <PageLayout title="Loading quiz" description="Warming up questions..." />;
  }

  const handleSubmit = async () => {
    if (!lessonId || !state.activeChild) return;
    const result = await submitQuiz(lessonId, { childId: state.activeChild.id, answers });
    await updateLessonProgress(lessonId, {
      childId: state.activeChild.id,
      status: 'completed',
      score: result.score,
      timeSpentSeconds: 300
    });
    setFeedback(`You scored ${result.score}%. Great job!`);
  };

  return (
    <PageLayout title="Quick quiz" description="Show what you learned!">
      <Card>
        <div className="flex flex-col gap-6">
          {quiz.questions?.map((question: any, index: number) => (
            <div key={question.prompt} className="flex flex-col gap-3">
              <p className="text-base font-semibold text-sky-900">
                {index + 1}. {question.prompt}
              </p>
              <div className="grid gap-2">
                {question.options.map((option: string, optionIndex: number) => (
                  <button
                    key={option}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                      answers[index] === optionIndex ? 'border-sky-500 bg-sky-50' : 'border-sky-100'
                    }`}
                    onClick={() => {
                      setAnswers((prev) => {
                        const next = [...prev];
                        next[index] = optionIndex;
                        return next;
                      });
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {feedback && <p className="rounded-2xl bg-sunshine-100 px-4 py-3 text-sm font-semibold text-sky-800">{feedback}</p>}
          <div className="flex flex-wrap gap-3">
            <Button onClick={handleSubmit}>Submit answers</Button>
            <Button variant="ghost" onClick={() => navigate('/child/dashboard')}>
              Back to dashboard
            </Button>
          </div>
        </div>
      </Card>
    </PageLayout>
  );
};
