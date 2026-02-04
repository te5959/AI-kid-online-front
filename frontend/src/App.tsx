import { Routes, Route, Navigate } from 'react-router-dom';
import { OnboardingPage } from './pages/onboarding/OnboardingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ChildSelectionPage } from './pages/child/ChildSelectionPage';
import { ChildDashboardPage } from './pages/child/ChildDashboardPage';
import { LessonPage } from './pages/child/LessonPage';
import { QuizPage } from './pages/child/QuizPage';
import { PlaygroundPage } from './pages/child/PlaygroundPage';
import { ParentDashboardPage } from './pages/parent/ParentDashboardPage';
import { ProtectedRoute } from './routes/ProtectedRoute';

export const App = () => (
  <Routes>
    <Route path="/" element={<OnboardingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route
      path="/children"
      element={
        <ProtectedRoute>
          <ChildSelectionPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/child/dashboard"
      element={
        <ProtectedRoute>
          <ChildDashboardPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/child/lesson/:lessonId"
      element={
        <ProtectedRoute>
          <LessonPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/child/quiz/:lessonId"
      element={
        <ProtectedRoute>
          <QuizPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/child/playground"
      element={
        <ProtectedRoute>
          <PlaygroundPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/parent/dashboard"
      element={
        <ProtectedRoute>
          <ParentDashboardPage />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
