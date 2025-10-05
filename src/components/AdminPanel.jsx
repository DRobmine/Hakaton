'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { 
  Shield, 
  Users, 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  UserCheck,
  Clock,
  Award,
  TrendingUp,
  Activity,
  Mail,
  Calendar,
  CheckCircle,
  XCircle,
  MoreVertical,
  Menu,
  ChevronDown
} from 'lucide-react'

export default function AdminPanel({ currentUser }) {
  const [users, setUsers] = useState([])
  const [lessons, setLessons] = useState([])
  const [stats, setStats] = useState({ totalUsers: 0, totalLessons: 0, activeUsers: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [selectedUser, setSelectedUser] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mobileView, setMobileView] = useState('grid') // 'grid' or 'list' for user cards

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  // Sample users data
  const sampleUsers = [
    {
      id: 1,
      username: 'john_doe',
      email: 'john.doe@example.com',
      role: 'user',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      progress: {
        completedLessons: [1, 2, 3],
        totalScore: 245,
        currentLesson: 4
      },
      status: 'active'
    },
    {
      id: 2,
      username: 'sarah_smith',
      email: 'sarah.smith@example.com',
      role: 'user',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      progress: {
        completedLessons: [1, 2, 3, 4, 5],
        totalScore: 420,
        currentLesson: 6
      },
      status: 'active'
    },
    {
      id: 3,
      username: 'mike_wilson',
      email: 'mike.wilson@example.com',
      role: 'user',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      progress: {
        completedLessons: [1],
        totalScore: 85,
        currentLesson: 2
      },
      status: 'inactive'
    },
    {
      id: 4,
      username: 'emma_johnson',
      email: 'emma.johnson@example.com',
      role: 'user',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      progress: {
        completedLessons: [1, 2, 3, 4, 5, 6, 7],
        totalScore: 680,
        currentLesson: 8
      },
      status: 'active'
    },
    {
      id: 5,
      username: 'alex_chen',
      email: 'alex.chen@example.com',
      role: 'user',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      progress: {
        completedLessons: [],
        totalScore: 0,
        currentLesson: 1
      },
      status: 'inactive'
    }
  ]

  useEffect(() => {
    if (currentUser && currentUser.role === 'admin') {
      loadAdminData()
    }
  }, [currentUser])

  const loadAdminData = async () => {
    try {
      // Simulate API call delay
      setTimeout(() => {
        setUsers(sampleUsers)
        setStats({
          totalUsers: sampleUsers.length,
          totalLessons: 12,
          activeUsers: sampleUsers.filter(u => u.status === 'active').length
        })
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error loading admin data:', error)
      setLoading(false)
    }
  }

  const onCreateLesson = async (data) => {
    try {
      // Simulate API call
      setTimeout(() => {
        const newLesson = {
          id: Date.now(),
          ...data,
          order: parseInt(data.order),
          createdAt: new Date().toISOString()
        }
        setLessons(prev => [...prev, newLesson])
        reset()
        alert('Lesson created successfully!')
      }, 500)
    } catch (error) {
      console.error('Error creating lesson:', error)
      alert('Failed to create lesson')
    }
  }

  const deleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(user => user.id !== userId))
    }
  }

  const toggleUserStatus = (userId) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ))
  }

  const promoteToAdmin = (userId) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, role: 'admin' }
        : user
    ))
  }

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="bg-white dark:bg-gray-800 p-6 text-center rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Access Denied</h3>
          <p className="text-gray-600 dark:text-gray-400">Admin privileges required to access this panel.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"
        />
        <span className="ml-3 text-gray-700 dark:text-gray-300">Loading admin panel...</span>
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 p-4 sm:p-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
          <div>
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage users, lessons, and platform content</p>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="sm:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
        >
          <Menu className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <motion.div whileHover={{ scale: 1.02, y: -1 }} className="col-span-1">
          <div className="bg-white dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500/10 to-blue-600/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Users</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</p>
              </div>
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -1 }} className="col-span-1">
          <div className="bg-white dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-green-500/10 to-green-600/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Active Users</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.activeUsers}</p>
              </div>
              <UserCheck className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -1 }} className="col-span-1">
          <div className="bg-white dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-500/10 to-purple-600/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Lessons</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalLessons}</p>
              </div>
              <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -1 }} className="col-span-1">
          <div className="bg-white dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-orange-600/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Engagement</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {Math.round((stats.activeUsers / stats.totalUsers) * 100)}%
                </p>
              </div>
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Admin Tabs */}
      <motion.div variants={itemVariants}>
        <div className="w-full">
          {/* Mobile Tab Selector */}
          <div className="sm:hidden mb-4">
            <select 
              value={selectedTab}
              onChange={(e) => setSelectedTab(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="overview">Overview</option>
              <option value="lessons">Manage Lessons</option>
              <option value="users">Manage Users ({users.length})</option>
            </select>
          </div>

          {/* Desktop Tabs */}
          <div className="hidden sm:grid w-full grid-cols-3 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg mb-6">
            {['overview', 'lessons', 'users'].map((tab) => (
              <button
                key={tab}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedTab === tab
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
                onClick={() => setSelectedTab(tab)}
              >
                {tab === 'overview' && 'Overview'}
                {tab === 'lessons' && 'Manage Lessons'}
                {tab === 'users' && `Manage Users (${users.length})`}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {selectedTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900 dark:text-white">
                    <Award className="w-5 h-5" />
                    <span>Platform Overview</span>
                  </h3>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">Recent Activity</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <UserCheck className="w-4 h-4 text-green-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            Active users: {users.filter(u => u.status === 'active').length} online
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            Total lessons completed: {users.reduce((acc, user) => acc + (user.progress?.completedLessons?.length || 0), 0)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            New users today: {users.filter(u => new Date(u.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">User Progress Distribution</h4>
                      <div className="space-y-2">
                        {[
                          { level: 'Beginner', range: '0-3 lessons', users: users.filter(u => (u.progress?.completedLessons?.length || 0) <= 3).length },
                          { level: 'Intermediate', range: '4-7 lessons', users: users.filter(u => (u.progress?.completedLessons?.length || 0) > 3 && (u.progress?.completedLessons?.length || 0) <= 7).length },
                          { level: 'Advanced', range: '8+ lessons', users: users.filter(u => (u.progress?.completedLessons?.length || 0) > 7).length }
                        ].map((item, index) => {
                          const percentage = Math.round((item.users / users.length) * 100)
                          return (
                            <div key={item.level} className="flex items-center space-x-2">
                              <span className="text-xs sm:text-sm w-20 sm:w-28 text-gray-700 dark:text-gray-300">{item.level}:</span>
                              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <motion.div 
                                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{ delay: index * 0.2, duration: 0.8 }}
                                />
                              </div>
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                                {item.users} ({percentage}%)
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Lessons Tab */}
          {selectedTab === 'lessons' && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Create Lesson Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                  <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900 dark:text-white">
                      <Plus className="w-5 h-5" />
                      <span>Create New Lesson</span>
                    </h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <form onSubmit={handleSubmit(onCreateLesson)} className="space-y-4">
                      <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Lesson Title
                        </label>
                        <input 
                          id="title" 
                          {...register('title', { required: 'Title is required' })}
                          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                            errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Description
                        </label>
                        <input 
                          id="description" 
                          {...register('description', { required: 'Description is required' })}
                          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                            errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="order" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Order
                          </label>
                          <input 
                            id="order" 
                            type="number"
                            {...register('order', { required: 'Order is required' })}
                            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                              errors.order ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                            }`}
                          />
                        </div>
                        <div>
                          <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Difficulty
                          </label>
                          <select 
                            {...register('difficulty')}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          >
                            <option value="">Select difficulty</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Lesson Content
                        </label>
                        <textarea 
                          id="content" 
                          rows={4}
                          {...register('content', { required: 'Content is required' })}
                          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                            errors.content ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create Lesson
                      </button>
                    </form>
                  </div>
                </div>
              </motion.div>

              {/* Lessons List */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                  <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900 dark:text-white">
                      <BookOpen className="w-5 h-5" />
                      <span>Existing Lessons ({lessons.length})</span>
                    </h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                      No lessons created yet. Use the form to create your first lesson.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Users Tab */}
          {selectedTab === 'users' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                    <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900 dark:text-white">
                      <Users className="w-5 h-5" />
                      <span>User Management ({users.length} users)</span>
                    </h3>
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Active: {users.filter(u => u.status === 'active').length} | 
                        Inactive: {users.filter(u => u.status === 'inactive').length}
                      </div>
                      <button 
                        onClick={() => setMobileView(mobileView === 'grid' ? 'list' : 'grid')}
                        className="sm:hidden px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm"
                      >
                        {mobileView === 'grid' ? 'List' : 'Grid'}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  {/* Mobile Grid View */}
                  <div className="sm:hidden">
                    {mobileView === 'grid' ? (
                      <div className="grid grid-cols-1 gap-4">
                        {users.map((user, index) => (
                          <motion.div
                            key={user.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
                          >
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                {user.username[0].toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 dark:text-white truncate">{user.username}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
                              </div>
                            </div>
                            
                            <div className="space-y-2 mb-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Role:</span>
                                <span className={`px-2 py-1 text-xs rounded-md ${
                                  user.role === 'admin' 
                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                }`}>
                                  {user.role}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Status:</span>
                                <span className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-md ${
                                  user.status === 'active'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                }`}>
                                  {user.status === 'active' ? (
                                    <><CheckCircle className="w-3 h-3" /><span>Active</span></>
                                  ) : (
                                    <><XCircle className="w-3 h-3" /><span>Inactive</span></>
                                  )}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Progress:</span>
                                <span className="font-semibold">
                                  {user.progress?.completedLessons?.length || 0}/{stats.totalLessons}
                                </span>
                              </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-3">
                              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                <span>Completion</span>
                                <span>{Math.round(((user.progress?.completedLessons?.length || 0) / stats.totalLessons) * 100)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div 
                                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                                  style={{ 
                                    width: `${((user.progress?.completedLessons?.length || 0) / stats.totalLessons) * 100}%` 
                                  }}
                                />
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-2">
                              {user.role !== 'admin' && (
                                <button 
                                  onClick={() => promoteToAdmin(user.id)}
                                  className="flex-1 px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-md transition-colors"
                                >
                                  Promote
                                </button>
                              )}
                              
                              <button 
                                onClick={() => toggleUserStatus(user.id)}
                                className={`flex-1 px-2 py-1 text-xs rounded-md transition-colors ${
                                  user.status === 'active'
                                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                              >
                                {user.status === 'active' ? 'Deactivate' : 'Activate'}
                              </button>

                              <button 
                                onClick={() => deleteUser(user.id)}
                                className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                                title="Delete User"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      /* Mobile List View */
                      <div className="space-y-3">
                        {users.map((user, index) => (
                          <motion.div
                            key={user.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                  {user.username[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{user.username}</p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">{user.email}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-1">
                                <button 
                                  onClick={() => toggleUserStatus(user.id)}
                                  className={`p-1 rounded ${
                                    user.status === 'active' ? 'text-green-600' : 'text-gray-600'
                                  }`}
                                >
                                  {user.status === 'active' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                </button>
                                <button 
                                  onClick={() => deleteUser(user.id)}
                                  className="p-1 text-red-600 rounded"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden sm:block space-y-4">
                    {users.map((user, index) => (
                      <motion.div
                        key={user.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                              {user.username[0].toUpperCase()}
                            </div>
                            <div>
                              <div className="flex items-center space-x-3 mb-1">
                                <span className="font-semibold text-gray-900 dark:text-white">{user.username}</span>
                                <span className={`px-2 py-1 text-xs rounded-md ${
                                  user.role === 'admin' 
                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                }`}>
                                  {user.role}
                                </span>
                                <span className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-md ${
                                  user.status === 'active'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                }`}>
                                  {user.status === 'active' ? (
                                    <><CheckCircle className="w-3 h-3" /><span>Active</span></>
                                  ) : (
                                    <><XCircle className="w-3 h-3" /><span>Inactive</span></>
                                  )}
                                </span>
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                <span className="flex items-center space-x-1">
                                  <Mail className="w-3 h-3" />
                                  <span>{user.email}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>Joined: {new Date(user.createdAt).toLocaleDateString()}</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            {/* Progress Stats */}
                            <div className="text-right mr-4">
                              <div className="flex items-center space-x-4">
                                <div className="text-center">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {user.progress?.completedLessons?.length || 0}/{stats.totalLessons}
                                  </p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">Lessons</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {user.progress?.totalScore || 0}
                                  </p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">Points</p>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2">
                              {user.role !== 'admin' && (
                                <button 
                                  onClick={() => promoteToAdmin(user.id)}
                                  className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-md transition-colors"
                                  title="Promote to Admin"
                                >
                                  Promote
                                </button>
                              )}
                              
                              <button 
                                onClick={() => toggleUserStatus(user.id)}
                                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                                  user.status === 'active'
                                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                              >
                                {user.status === 'active' ? 'Deactivate' : 'Activate'}
                              </button>

                              <button 
                                onClick={() => deleteUser(user.id)}
                                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                                title="Delete User"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>{Math.round(((user.progress?.completedLessons?.length || 0) / stats.totalLessons) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                              style={{ 
                                width: `${((user.progress?.completedLessons?.length || 0) / stats.totalLessons) * 100}%` 
                              }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}