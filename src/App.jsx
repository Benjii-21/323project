import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProjectWarningBanner from './components/layout/ProjectWarningBanner'
import Home from './pages/Home'
import Explore from './pages/Explore'
import AssetDetail from './pages/AssetDetail'
import Learn from './pages/Learn'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ProjectWarningBanner />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ProjectWarningBanner />
      {children}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/explore" element={<Layout><Explore /></Layout>} />
          <Route path="/asset/:id" element={<Layout><AssetDetail /></Layout>} />
          <Route path="/learn" element={<Layout><Learn /></Layout>} />
          <Route path="/signin" element={<AuthLayout><SignIn /></AuthLayout>} />
          <Route path="/signup" element={<AuthLayout><SignUp /></AuthLayout>} />
          <Route path="*" element={
            <Layout>
              <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <h1 className="text-6xl font-bold text-cb-dark mb-4">404</h1>
                <p className="text-xl text-cb-gray mb-8">Page not found</p>
                <a href="/" className="btn-primary inline-block">Go home</a>
              </div>
            </Layout>
          } />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  )
}
