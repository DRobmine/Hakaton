'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Moon, 
  Sun, 
  Code, 
  Play, 
  BookOpen, 
  Trophy, 
  Users, 
  Zap,
  Eye,
  Settings,
  LogIn,
  UserPlus,
  Shield,
  Globe,
  Home,
  User,
  BarChart3,
  LogOut,
  Menu,
  X
} from 'lucide-react'

import HtmlEditor from './HtmlEditor'
import LessonsSection from './LessonsSection'
import AdminPanel from './AdminPanel'
import BarChart from './Chart'
import CSSLessonsSection from './CssLanguage'
import HtmlSuperAnimatedTest from './Soat'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [mounted, setMounted] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [activeTab, setActiveTab] = useState('editor')
  const [showBar, setShowBar] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { register: loginRegister, handleSubmit: handleLoginSubmit, formState: { errors: loginErrors } } = useForm()
  const { register: signupRegister, handleSubmit: handleSignupSubmit, formState: { errors: signupErrors } } = useForm()

  useEffect(() => {
    setMounted(true)
    // Check for stored theme preference
    const savedTheme = localStorage.getItem('htmlhub_theme')
    if (savedTheme) {
      setTheme(savedTheme)
    }
    
    // Check for stored auth
    const token = localStorage.getItem('htmlhub_token')
    const user = localStorage.getItem('htmlhub_user')
    if (token && user) {
      setCurrentUser(JSON.parse(user))
    }
  }, [])

  useEffect(() => {
    // Apply theme to document and save preference
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('htmlhub_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const onLogin = async (data) => {
    try {
      // Simulate API call - replace with actual API
      const mockUser = {
        id: 1,
        username: data.username,
        email: 'user@example.com',
        role: data.username === 'Bekzod' ? 'admin' : 'user'
      }
      
      localStorage.setItem('htmlhub_token', 'mock_jwt_token')
      localStorage.setItem('htmlhub_user', JSON.stringify(mockUser))
      setCurrentUser(mockUser)
      setShowAuth(false)
    } catch (error) {
      console.error('Login error:', error)
      alert('Login failed. Please try again.')
    }
  }

  const onSignup = async (data) => {
    try {
      // Simulate API call - replace with actual API
      const mockUser = {
        id: Date.now(),
        username: data.username,
        email: data.email,
        role: 'user'
      }
      
      localStorage.setItem('htmlhub_token', 'mock_jwt_token')
      localStorage.setItem('htmlhub_user', JSON.stringify(mockUser))
      setCurrentUser(mockUser)
      setShowAuth(false)
    } catch (error) {
      console.error('Registration error:', error)
      alert('Registration failed. Please try again.')
    }
  }

  const logout = () => {
    localStorage.removeItem('htmlhub_token')
    localStorage.removeItem('htmlhub_user')
    setCurrentUser(null)
    setMobileMenuOpen(false)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setMobileMenuOpen(false)
  }

  // Admin login check
  const isAdmin = currentUser && currentUser.role === 'admin'

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50 transition-colors duration-300"
      >
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Code className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                HTML Hub
              </h1>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden sm:flex items-center space-x-4">
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-600" />}
              </button>
              
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  <span className={`hidden md:inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                    isAdmin 
                      ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 border-red-300 dark:border-red-800' 
                      : 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-800'
                  }`}>
                    {isAdmin ? <Shield className="w-3 h-3 mr-1" /> : <User className="w-3 h-3 mr-1" />}
                    {currentUser.username}
                  </span>
                  <button 
                    className="flex items-center px-3 py-1 border border-gray-300 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                    onClick={logout}
                  >
                    <LogOut className="w-3 h-3 mr-1" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <button 
                  className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                  onClick={() => setShowAuth(true)}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Login</span>
                </button>
              )}
            </div>

            {/* Mobile Navigation Button */}
            <div className="flex sm:hidden items-center space-x-2">
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-600" />}
              </button>
              
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="sm:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {currentUser ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                        isAdmin 
                          ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 border-red-300 dark:border-red-800' 
                          : 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-800'
                      }`}>
                        {isAdmin ? <Shield className="w-3 h-3 mr-1" /> : <User className="w-3 h-3 mr-1" />}
                        {currentUser.username}
                      </span>
                      <button 
                        className="flex items-center px-3 py-1 border border-gray-300 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                        onClick={logout}
                      >
                        <LogOut className="w-3 h-3 mr-1" />
                        Logout
                      </button>
                    </div>
                    
                    {/* Mobile Navigation Tabs */}
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => handleTabChange('editor')}
                        className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                          activeTab === 'editor' 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <Code className="w-4 h-4" />
                        <span>Editor</span>
                      </button>
                      
                      <button 
                        onClick={() => handleTabChange('lessons')}
                        className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                          activeTab === 'lessons' 
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Lessons</span>
                      </button>
                      
                      <button 
                        onClick={() => handleTabChange('css lessons')}
                        className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                          activeTab === 'css lessons' 
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>CSS</span>
                      </button>
                      
                      <button 
                        onClick={() => handleTabChange('challenges')}
                        className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                          activeTab === 'challenges' 
                            ? 'bg-green-600 text-white shadow-lg shadow-green-600/25' 
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Challenges</span>
                      </button>

                      {isAdmin && (
                        <button 
                          onClick={() => handleTabChange('admin')}
                          className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm col-span-2 ${
                            activeTab === 'admin' 
                              ? 'bg-red-600 text-white shadow-lg shadow-red-600/25' 
                              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`}
                        >
                          <Shield className="w-4 h-4" />
                          <span>Admin</span>
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <button 
                    className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                    onClick={() => {
                      setShowAuth(true)
                      setMobileMenuOpen(false)
                    }}
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Navigation Sidebar for Desktop Logged-in Users */}
      {currentUser && (
        <motion.nav 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="hidden sm:block border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-16 z-40 transition-colors duration-300"
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-3">
              {/* Left side - Main navigation */}
              <div className="flex items-center space-x-1 flex-wrap gap-2">
                <button 
                  onClick={() => setActiveTab('editor')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === 'editor' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  <span>Editor</span>
                </button>
                
                <button 
                  onClick={() => setActiveTab('lessons')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === 'lessons' 
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Lessons</span>
                </button>
                <button 
                  onClick={() => setActiveTab('css lessons')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === 'css lessons' 
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>CSS Lessons</span>
                </button>
                
                <button 
                  onClick={() => setActiveTab('challenges')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === 'challenges' 
                      ? 'bg-green-600 text-white shadow-lg shadow-green-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>Challenges</span>
                </button>

                {isAdmin && (
                  <button 
                    onClick={() => setActiveTab('admin')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === 'admin' 
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/25' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </button>
                )}
              </div>

              {/* Right side - User actions */}
              <div className="flex items-center space-x-4">
                <button onClick={() => setShowBar(true)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                  <BarChart3 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>
                
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                  <Settings className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </motion.nav>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {!currentUser ? (
          /* Hero Section for Non-logged in users */
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8 sm:py-16"
          >
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Master HTML Interactively
            </motion.h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Learn HTML with live coding, structured lessons, and interactive challenges. 
              Start your web development journey today!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 max-w-4xl mx-auto px-4">
              <motion.div 
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Play className="w-8 h-8 sm:w-12 sm:h-12 text-blue-600 dark:text-blue-400 mx-auto mb-3 sm:mb-4" />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">Live Editor</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Code and see results instantly with our real-time HTML compiler</p>
                  <motion.div 
                    className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-blue-400/10 rounded-full"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <motion.div
                    animate={{ 
                      rotateY: [0, 180, 360],
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <BookOpen className="w-8 h-8 sm:w-12 sm:h-12 text-purple-600 dark:text-purple-400 mx-auto mb-3 sm:mb-4" />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">Structured Learning</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Progress through carefully crafted lessons from basics to advanced</p>
                  <motion.div 
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400"
                    animate={{ 
                      scaleX: [0, 1, 0],
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Trophy className="w-8 h-8 sm:w-12 sm:h-12 text-green-600 dark:text-green-400 mx-auto mb-3 sm:mb-4" />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">Interactive Challenges</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Test your skills with coding challenges and quizzes</p>
                  <motion.div 
                    className="absolute top-2 right-2"
                    animate={{ 
                      rotate: [0, 360],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full" />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className='flex justify-center items-center px-4'>
                <button 
                  className="flex items-center text-base sm:text-lg px-6 py-4 sm:px-8 sm:py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 relative overflow-hidden w-full max-w-sm"
                  onClick={() => setShowAuth(true)}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: [-100, 200] }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: "easeInOut"
                    }}
                  />
                  <UserPlus className="w-5 h-5 mr-2 relative z-10" />
                  <span className="relative z-10">Get Started Free</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          /* Dashboard for logged in users */
          <div className="space-y-6 sm:space-y-8">

            {/* Main Content based on active tab */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'editor' && (
                  <div className="space-y-6">
                    <HtmlEditor />
                  </div>
                )}

                {activeTab === 'lessons' && (
                  <div className="space-y-6">
                    <LessonsSection currentUser={currentUser} />
                  </div>
                )}
                {activeTab === 'css lessons' && (
                  <div className="space-y-6">
                    <CSSLessonsSection currentUser={currentUser} />
                  </div>
                )}

                {activeTab === 'challenges' && (
                  <div className="space-y-6">
                    <HtmlSuperAnimatedTest currentUser={currentUser} />
                  </div>
                )}

                {activeTab === 'admin' && isAdmin && (
                  <div className="space-y-6">
                    <AdminPanel currentUser={currentUser} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full border border-gray-200 dark:border-gray-700 shadow-2xl mx-4"
          >
            <div className="p-4 sm:p-6">
              <div className="flex items-center space-x-2 mb-4">
                {authMode === 'login' ? <LogIn className="w-5 h-5 text-blue-600 dark:text-blue-400" /> : <UserPlus className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{authMode === 'login' ? 'Login' : 'Sign Up'}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm sm:text-base">
                {authMode === 'login' 
                  ? 'Enter your credentials to access your learning dashboard' 
                  : 'Create an account to start learning HTML'}
              </p>
              
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg mb-6">
                <button 
                  className={`px-3 sm:px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                    authMode === 'login' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                  onClick={() => setAuthMode('login')}
                >
                  Login
                </button>
                <button 
                  className={`px-3 sm:px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                    authMode === 'signup' 
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                  onClick={() => setAuthMode('signup')}
                >
                  Sign Up
                </button>
              </div>
              
              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
                  <div>
                    <label htmlFor="username" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Username</label>
                    <input 
                      id="username" 
                      type="text"
                      className={`w-full px-3 py-2 bg-white dark:bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition-colors duration-200 text-sm ${
                        loginErrors.username ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      {...loginRegister('username', { required: 'Username is required' })}
                    />
                    {loginErrors.username && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-1">{loginErrors.username.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Password</label>
                    <input 
                      id="password" 
                      type="password"
                      className={`w-full px-3 py-2 bg-white dark:bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition-colors duration-200 text-sm ${
                        loginErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      {...loginRegister('password', { required: 'Password is required' })}
                    />
                    {loginErrors.password && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-1">{loginErrors.password.message}</p>
                    )}
                  </div>
                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 text-sm sm:text-base"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSignupSubmit(onSignup)} className="space-y-4">
                  <div>
                    <label htmlFor="signup-username" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Username</label>
                    <input 
                      id="signup-username" 
                      type="text"
                      className={`w-full px-3 py-2 bg-white dark:bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-colors duration-200 text-sm ${
                        signupErrors.username ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      {...signupRegister('username', { required: 'Username is required' })}
                    />
                    {signupErrors.username && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-1">{signupErrors.username.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email</label>
                    <input 
                      id="email" 
                      type="email"
                      className={`w-full px-3 py-2 bg-white dark:bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-colors duration-200 text-sm ${
                        signupErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      {...signupRegister('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                    />
                    {signupErrors.email && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-1">{signupErrors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="signup-password" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Password</label>
                    <input 
                      id="signup-password" 
                      type="password"
                      className={`w-full px-3 py-2 bg-white dark:bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-colors duration-200 text-sm ${
                        signupErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      {...signupRegister('password', { 
                        required: 'Password is required',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters'
                        }
                      })}
                    />
                    {signupErrors.password && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-1">{signupErrors.password.message}</p>
                    )}
                  </div>
                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 text-sm sm:text-base"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign Up
                  </button>
                </form>
              )}
              
              <button 
                className="w-full mt-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-200 text-sm sm:text-base"
                onClick={() => setShowAuth(false)}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {
        showBar && <BarChart setShowBar={setShowBar}/>
      }
    </div>
  )
}