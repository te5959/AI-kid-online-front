import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LessonPage } from '../pages/child/LessonPage';
import { vi } from 'vitest';

vi.mock('../api/lessons.api', () => ({
  getLesson: () => Promise.resolve({
    title: 'Lesson',
    summary: 'Summary',
    contentJson: { sections: [{ heading: 'Hi', body: 'Hello' }] }
  })
}));

vi.mock('../api/progress.api', () => ({
  updateLessonProgress: () => Promise.resolve({})
}));

vi.mock('../context/ChildContext', () => ({
  useChild: () => ({ state: { activeChild: { id: 'child-1', nickname: 'Nova' } } })
}));

describe('Lesson flow', () => {
  it('renders lesson content', async () => {
    render(
      <BrowserRouter>
        <LessonPage />
      </BrowserRouter>
    );

    expect(await screen.findByText('Hi')).toBeInTheDocument();
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
