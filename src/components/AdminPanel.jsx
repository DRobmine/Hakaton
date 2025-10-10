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
import axiosInstance from '../axios/axiosInstanse'
import { useTranslation } from "react-i18next"

export default function AdminPanel({ currentUser }) {
  const [users, setUsers] = useState([])
  const [lessons, setLessons] = useState([])
  const [stats, setStats] = useState({ totalUsers: 0, totalLessons: 0, activeUsers: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [selectedUser, setSelectedUser] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [userData, setUserData] = useState([])
  const [mobileView, setMobileView] = useState('grid')

  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { t } = useTranslation()

  // Get users data from API
  const getData = async () => {
    try {
      const res = await axiosInstance.get('/user')
      setUserData(res.data.users || res.data.user || res.data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
      setUserData([])
    }
  }

  useEffect(() => {
    if (currentUser && currentUser.role === 'admin') {
      loadAdminData()
      getData()
      const interval = setInterval(getData, 1000);
    }
  }, [currentUser])

  const loadAdminData = async () => {
    try {
      await getData()
      setLoading(false)
    } catch (error) {
      console.error('Error loading admin data:', error)
      setLoading(false)
    }
  }

  // Update users and stats when userData changes
  useEffect(() => {
    if (userData.length > 0) {
      setUsers(userData)
      setStats({
        totalUsers: userData.filter(u => u.role !== 'admin').length - 1,
        totalLessons: 10,
        activeUsers: userData.length
      })
    } else {
      setUsers([])
      setStats({ totalUsers: 0, totalLessons: 0, activeUsers: 0 })
    }
  }, [userData, currentUser])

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
        alert(t('lessonCreatedSuccess'))
      }, 500)
    } catch (error) {
      console.error('Error creating lesson:', error)
      alert(t('lessonCreateFailed'))
    }
  }

  const deleteUser = async (id) => {
    try {
      await axiosInstance.delete(`/user/${id}`);
      getData();
    } catch (err) {
      console.error("Unsuccessful:", err);
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      const user = users.find(u => u.id === userId)
      const newStatus = user.status === 'active' ? 'inactive' : 'active'
      
      // Call API to update user status
      await axiosInstance.patch(`/user/${userId}`, { status: newStatus })
      
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, status: newStatus }
          : user
      ))
      setUserData(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, status: newStatus }
          : user
      ))
    } catch (error) {
      console.error('Error updating user status:', error)
      alert(t('userStatusUpdateFailed'))
    }
  }

  const promoteToAdmin = async (userId) => {
    try {
      // Call API to promote user to admin
      await axiosInstance.patch(`/user/${userId}`, { role: 'admin' })
      
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, role: 'admin' }
          : user
      ))
      setUserData(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, role: 'admin' }
          : user
      ))
      alert(t('userPromotedSuccess'))
    } catch (error) {
      console.error('Error promoting user:', error)
      alert(t('userPromoteFailed'))
    }
  }

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="bg-white dark:bg-gray-800 p-6 text-center rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{t('accessDenied')}</h3>
          <p className="text-gray-600 dark:text-gray-400">{t('adminPrivilegesRequired')}</p>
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
        <span className="ml-3 text-gray-700 dark:text-gray-300">{t('loadingAdminPanel')}</span>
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
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 dark:text-white">{t('adminPanel')}</h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{t('adminPanelDescription')}</p>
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
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{t('totalUsers')}</p>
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
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{t('activeUsers')}</p>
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
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{t('totalLessons')}</p>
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
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{t('engagement')}</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalUsers > 0 ? Math.round((stats.totalUsers / stats.activeUsers) * 100) : 0}%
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
              <option value="overview">{t('overview')}</option>
              <option value="lessons">{t('manageLessons')}</option>
              <option value="users">{t('manageUsers')} ({users.length})</option>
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
                {tab === 'overview' && t('overview')}
                {tab === 'lessons' && t('manageLessons')}
                {tab === 'users' && `${t('manageUsers')} (${users.length})`}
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
                    <span>{t('platformOverview')}</span>
                  </h3>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">{t('recentActivity')}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <UserCheck className="w-4 h-4 text-green-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {t('activeUsersOnline', { count: users.filter(u => u.status === 'active').length })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {t('totalLessonsCompleted', { count: users.reduce((acc, user) => acc + (user.progress?.completedLessons?.length || 0), 0) })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {t('newUsersToday', { count: users.filter(u => new Date(u.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length })}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">{t('userProgressDistribution')}</h4>
                      <div className="space-y-2">
                        {[
                          { level: t('beginner'), range: t('lessonsRange', { from: 0, to: 3 }), users: users.filter(u => (u.progress?.completedLessons?.length || 0) <= 3).length },
                          { level: t('intermediate'), range: t('lessonsRange', { from: 4, to: 7 }), users: users.filter(u => (u.progress?.completedLessons?.length || 0) > 3 && (u.progress?.completedLessons?.length || 0) <= 7).length },
                          { level: t('advanced'), range: t('lessonsRange', { from: 8, to: '+' }), users: users.filter(u => (u.progress?.completedLessons?.length || 0) > 7).length }
                        ].map((item, index) => {
                          const percentage = users.length > 0 ? Math.round((item.users / users.length) * 100) : 0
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
                      <span>{t('createNewLesson')}</span>
                    </h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <form onSubmit={handleSubmit(onCreateLesson)} className="space-y-4">
                      <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('lessonTitle')}
                        </label>
                        <input 
                          id="title" 
                          {...register('title', { required: t('titleRequired') })}
                          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                            errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('description')}
                        </label>
                        <input 
                          id="description" 
                          {...register('description', { required: t('descriptionRequired') })}
                          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                            errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="order" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            {t('order')}
                          </label>
                          <input 
                            id="order" 
                            type="number"
                            {...register('order', { required: t('orderRequired') })}
                            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                              errors.order ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                            }`}
                          />
                        </div>
                        <div>
                          <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            {t('difficulty')}
                          </label>
                          <select 
                            {...register('difficulty')}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          >
                            <option value="">{t('selectDifficulty')}</option>
                            <option value="beginner">{t('beginner')}</option>
                            <option value="intermediate">{t('intermediate')}</option>
                            <option value="advanced">{t('advanced')}</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('lessonContent')}
                        </label>
                        <textarea 
                          id="content" 
                          rows={4}
                          {...register('content', { required: t('contentRequired') })}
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
                        {t('createLesson')}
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
                      <span>{t('existingLessons', { count: lessons.length })}</span>
                    </h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    {lessons.length === 0 ? (
                      <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                        {t('noLessonsCreated')}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {lessons.map((lesson) => (
                          <div key={lesson.id} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white">{lesson.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{lesson.description}</p>
                            <div className="flex justify-between items-center mt-2">
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {t('order')}: {lesson.order} • {lesson.difficulty}
                              </span>
                              <button className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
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
                      <span>{t('userManagement', { count: users.length })}</span>
                    </h3>
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {t('active')}: {users.filter(u => u.status === 'active').length} | 
                        {t('inactive')}: {users.filter(u => u.status === 'inactive').length}
                      </div>
                      <button 
                        onClick={() => setMobileView(mobileView === 'grid' ? 'list' : 'grid')}
                        className="sm:hidden px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm"
                      >
                        {mobileView === 'grid' ? t('list') : t('grid')}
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
                            key={user.id || user._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
                          >
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                {user.username?.[0]?.toUpperCase() || user.login?.[0]?.toUpperCase() || 'U'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 dark:text-white truncate">{user.username || user.login || t('unknownUser')}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email || t('noEmail')}</p>
                              </div>
                            </div>
                            
                            <div className="space-y-2 mb-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">{t('role')}:</span>
                                <span className={`px-2 py-1 text-xs rounded-md ${
                                  user.role === 'admin' 
                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                }`}>
                                  {user.role || 'user'}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">{t('status')}:</span>
                                <span className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-md ${
                                  user.status === 'active'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                }`}>
                                  {user.status === 'active' ? (
                                    <><CheckCircle className="w-3 h-3" /><span>{t('active')}</span></>
                                  ) : (
                                    <><XCircle className="w-3 h-3" /><span>{t('inactive')}</span></>
                                  )}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">{t('progress')}:</span>
                                <span className="font-semibold">
                                  {user.progress?.completedLessons?.length || 0}/{stats.totalLessons}
                                </span>
                              </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-3">
                              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                <span>{t('completion')}</span>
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
                                  onClick={() => promoteToAdmin(user.id || user._id)}
                                  className="flex-1 px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-md transition-colors"
                                >
                                  {t('promote')}
                                </button>
                              )}
                              
                              <button 
                                onClick={() => toggleUserStatus(user.id || user._id)}
                                className={`flex-1 px-2 py-1 text-xs rounded-md transition-colors ${
                                  user.status === 'active'
                                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                              >
                                {user.status === 'active' ? t('deactivate') : t('activate')}
                              </button>

                              <button 
                                onClick={() => deleteUser(user.id || user._id)}
                                className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                                title={t('deleteUser')}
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
                            key={user.id || user._id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                  {user.username?.[0]?.toUpperCase() || user.login?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{user.username || user.login || t('unknownUser')}</p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">{user.email || t('noEmail')}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-1">
                                <button 
                                  onClick={() => toggleUserStatus(user.id || user._id)}
                                  className={`p-1 rounded ${
                                    user.status === 'active' ? 'text-green-600' : 'text-gray-600'
                                  }`}
                                >
                                  {user.status === 'active' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                </button>
                                <button 
                                  onClick={() => deleteUser(user.id || user._id)}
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
                        key={user.id || user._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                              {user.username?.[0]?.toUpperCase() || user.login?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div>
                              <div className="flex items-center space-x-3 mb-1">
                                <span className="font-semibold text-gray-900 dark:text-white">{user.username || user.login || t('unknownUser')}</span>
                                <span className={`px-2 py-1 text-xs rounded-md ${
                                  user.role === 'admin' 
                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                }`}>
                                  {user.role || 'user'}
                                </span>
                                <span className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-md ${
                                  user.status === 'active'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                }`}>
                                  {user.status === 'active' ? (
                                    <><CheckCircle className="w-3 h-3" /><span>{t('active')}</span></>
                                  ) : (
                                    <><XCircle className="w-3 h-3" /><span>{t('inactive')}</span></>
                                  )}
                                </span>
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                <span className="flex items-center space-x-1">
                                  <Mail className="w-3 h-3" />
                                  <span>{user.email || t('noEmail')}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{t('joined')}: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : t('unknown')}</span>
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
                                  <p className="text-xs text-gray-600 dark:text-gray-400">{t('lessons')}</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {user.progress?.totalScore || 0}
                                  </p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">{t('points')}</p>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2">
                              {user.role !== 'admin' && (
                                <button 
                                  onClick={() => promoteToAdmin(user.id || user._id)}
                                  className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-md transition-colors"
                                  title={t('promoteToAdmin')}
                                >
                                  {t('promote')}
                                </button>
                              )}
                              
                              <button 
                                onClick={() => toggleUserStatus(user.id || user._id)}
                                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                                  user.status === 'active'
                                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                              >
                                {user.status === 'active' ? t('deactivate') : t('activate')}
                              </button>

                              <button 
                                onClick={() => deleteUser(user.id || user._id)}
                                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                                title={t('deleteUser')}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                            <span>{t('progress')}</span>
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