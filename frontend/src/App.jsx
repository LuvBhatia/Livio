import { Routes } from 'react-router'
import { Route } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import ChatsPage from './pages/ChatsPage.jsx'
import CallPage from './pages/CallPage.jsx'
import FriendsPage from './pages/FriendsPage.jsx'
import {Toaster} from 'react-hot-toast'
import { Navigate } from 'react-router'
import PageLoader from './components/PageLoader.jsx'
import useAuthUser from './hooks/useAuthUser.js'
import Layout from './components/Layout.jsx'
import { useThemeStore } from './store/useThemeStore.js'

const App = () => {
  const {isLoading, authUser}=useAuthUser();
  const {theme } = useThemeStore();

  const isAuthenticated=Boolean(authUser);


  const isOnboarded=authUser?.isOnboarded;

  if(isLoading){
    return <PageLoader/>;
  }
  return (
    <div className="h-screen" data-theme={theme}>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar>
                <HomePage />
              </Layout>
            ) : !isAuthenticated ? (
              <LandingPage />
            ) : (
              <Navigate to="/onboarding" />
            )
          }
        />
        <Route path="/signup" element={!isAuthenticated ? <SignUpPage/> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage/> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route path="/forgot-password" element={!isAuthenticated ? <ForgotPasswordPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route path="/reset-password/:token" element={!isAuthenticated ? <ResetPasswordPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route path="/onboarding" element={ isAuthenticated && !isOnboarded ? <OnboardingPage/> : <Navigate to="/"/>} />
        <Route path="/friends" element={ isAuthenticated && isOnboarded ? (<Layout showSidebar><FriendsPage/></Layout>) : (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)} />
        <Route path="/chats" element={ isAuthenticated && isOnboarded ? (<Layout showSidebar><ChatsPage/></Layout>) : (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)} />
        <Route path="/notifications" element={ isAuthenticated && isOnboarded ? (<Layout showSidebar><NotificationsPage/></Layout>) : (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)} />
        <Route path="/chat/:id" element={ isAuthenticated && isOnboarded ? (<Layout hoverSidebar><ChatPage/></Layout>) : (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)} />
        <Route
          path="/call/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <CallPage />
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />


      </Routes>
      <Toaster/>
    </div>
  )
}

export default App
