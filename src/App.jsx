import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import AppLayout from './components/AppLayout.jsx';

import LoginScreen from './screens/LoginScreen.jsx';
import JoinScreen from './screens/JoinScreen.jsx';
import StudentDashboard from './screens/student/StudentDashboard.jsx';
import CatalogScreen from './screens/student/CatalogScreen.jsx';
import StudentTreeScreen from './screens/student/StudentTreeScreen.jsx';
import StudentVideosScreen from './screens/student/StudentVideosScreen.jsx';
import MentorReviewScreen from './screens/student/MentorReviewScreen.jsx';
import InstructorDashboard from './screens/instructor/InstructorDashboard.jsx';
import AuthorTreesScreen from './screens/instructor/AuthorTreesScreen.jsx';
import TreeEditorScreen from './screens/instructor/TreeEditorScreen.jsx';
import InstructorStudentsScreen from './screens/instructor/InstructorStudentsScreen.jsx';
import InstructorStudentDetail from './screens/instructor/InstructorStudentDetail.jsx';
import InstructorTreeScreen from './screens/instructor/InstructorTreeScreen.jsx';
import InstructorVideosScreen from './screens/instructor/InstructorVideosScreen.jsx';

// Role guard: bounce to login if not signed in / wrong role.
function RequireRole({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return null; // wait for the Supabase session to resolve before routing
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={user.role === 'instructor' ? '/coach' : '/app'} replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-[#05070d] text-white">
      <AuthProvider>
        <StoreProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/join/:treeId" element={<JoinScreen />} />

            {/* Student area */}
            <Route path="/app" element={<RequireRole role="student"><AppLayout role="student" /></RequireRole>}>
              <Route index element={<StudentDashboard />} />
              <Route path="catalog" element={<CatalogScreen />} />
              <Route path="tree/:treeId" element={<StudentTreeScreen />} />
              <Route path="videos" element={<StudentVideosScreen />} />
              <Route path="review" element={<MentorReviewScreen />} />
            </Route>

            {/* Author / coach area */}
            <Route path="/coach" element={<RequireRole role="instructor"><AppLayout role="instructor" /></RequireRole>}>
              <Route index element={<InstructorDashboard />} />
              <Route path="trees" element={<AuthorTreesScreen />} />
              <Route path="trees/:treeId/edit" element={<TreeEditorScreen />} />
              <Route path="students" element={<InstructorStudentsScreen />} />
              <Route path="students/:id" element={<InstructorStudentDetail />} />
              <Route path="students/:id/tree/:treeId" element={<InstructorTreeScreen />} />
              <Route path="videos" element={<InstructorVideosScreen />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </HashRouter>
        </StoreProvider>
      </AuthProvider>
    </div>
  );
}
