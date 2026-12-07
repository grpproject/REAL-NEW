import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AuthPromptModal from './components/AuthPromptModal';

// Pages
import HomePage from './pages/HomePage';
import CourseListPage from './pages/CourseListPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import CourseRegistrationPage from './pages/CourseRegistrationPage';
import MyCoursesPage from './pages/MyCoursesPage';
import CourseManagementPage from './pages/CourseManagementPage';
import AddCoursePage from './pages/AddCoursePage';
import EditCoursePage from './pages/EditCoursePage';
import LearningMaterialPage from './pages/LearningMaterialPage';
import AdminEnrollmentsPage from './pages/AdminEnrollmentsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
   
return (
  <AuthProvider>
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900">
        <Navbar />
        <AuthPromptModal />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CourseListPage />} />
            <Route path="/courses/:id" element={<CourseDetailsPage />} />

            <Route path="/register-course" element={<CourseRegistrationPage />} />
            <Route path="/register-course/:courseId" element={<CourseRegistrationPage />} />

            <Route path="/my-courses" element={
              <ProtectedRoute>
                <MyCoursesPage />
              </ProtectedRoute>
            } />

            <Route path="/admin/courses" element={
              <AdminRoute>
                <CourseManagementPage />
              </AdminRoute>
            } />

            <Route path="/admin/courses/add" element={
              <AdminRoute>
                <AddCoursePage />
              </AdminRoute>
            } />

            <Route path="/admin/courses/:id/edit" element={
              <AdminRoute>
                <EditCoursePage />
              </AdminRoute>
            } />

            <Route path="/admin/materials" element={
              <AdminRoute>
                <LearningMaterialPage />
              </AdminRoute>
            } />

            <Route path="/admin/enrollments" element={
              <AdminRoute>
                <AdminEnrollmentsPage />
              </AdminRoute>
            } />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  </AuthProvider>
);

}
