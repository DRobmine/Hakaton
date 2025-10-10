'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, RefreshCw, Download, Copy, Eye, Code2, Palette } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function HtmlEditor() {
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My HTML Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
            padding: 20px;
            min-height: 100vh;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }
        .highlight {
            background-color: #ffeb3b;
            padding: 2px 4px;
            border-radius: 3px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to HTML Learning! 🎉</h1>
        <p>This is a <span class="highlight">live HTML editor</span>. 
        Edit the code on the left and see the results instantly!</p>
        
        <h2>HTML Elements You Can Try:</h2>
        <ul>
            <li><strong>Headings:</strong> h1, h2, h3...</li>
            <li><strong>Paragraphs:</strong> p</li>
            <li><strong>Lists:</strong> ul, ol, li</li>
            <li><strong>Links:</strong> a</li>
            <li><strong>Images:</strong> img</li>
        </ul>
        
        <button onclick="alert('Hello from HTML!')">Click Me!</button>
    </div>
</body>
</html>`)
  
 const [isRunning, setIsRunning] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(Date.now())
  const [isMobile, setIsMobile] = useState(false)
  const iframeRef = useRef(null)
  const { t } = useTranslation()

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Auto-run HTML code with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      runHtmlCode()
    }, 1000) // 1 second debounce

    return () => clearTimeout(timer)
  }, [htmlCode])

  const runHtmlCode = async () => {
    setIsRunning(true)
    
    try {
      // Update iframe with new HTML
      if (iframeRef.current) {
        const iframe = iframeRef.current
        iframe.srcdoc = htmlCode
      }
      
      setLastUpdate(Date.now())
    } catch (error) {
      console.error('Error running HTML:', error)
    } finally {
      setTimeout(() => setIsRunning(false), 500)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode)
      // You could add a toast notification here
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const downloadHtml = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'my-html-file.html'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const resetEditor = () => {
    setHtmlCode(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${t('newHtmlPageTitle')}</title>
</head>
<body>
    <h1>${t('helloWorld')}</h1>
    <p>${t('startCreatingHtml')}</p>
</body>
</html>`)
  }

  return (
    <div className="space-y-4 lg:space-y-6 p-2 sm:p-4">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex-1 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold flex items-center space-x-2">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
            <span className="truncate">{t('htmlLiveEditor')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
            {t('htmlEditorDescription')}
          </p>
        </div>
        
        <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            isRunning 
              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300' 
              : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
          } animate-pulse`}>
            {isRunning ? t('running') : t('live')}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
            {t('updated')}: {new Date(lastUpdate).toLocaleTimeString()}
          </span>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-wrap items-center gap-2"
      >
        <button 
          onClick={runHtmlCode} 
          disabled={isRunning}
          className="flex items-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
        >
          <Play className="w-4 h-4" />
          <span className="hidden xs:inline">{t('runCode')}</span>
        </button>
        
        <button 
          onClick={resetEditor}
          className="flex items-center space-x-2 px-3 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium transition-colors text-sm sm:text-base"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="hidden sm:inline">{t('reset')}</span>
        </button>
        
        <button 
          onClick={copyToClipboard}
          className="flex items-center space-x-2 px-3 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium transition-colors text-sm sm:text-base"
        >
          <Copy className="w-4 h-4" />
          <span className="hidden sm:inline">{t('copy')}</span>
        </button>
        
        <button 
          onClick={downloadHtml}
          className="flex items-center space-x-2 px-3 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium transition-colors text-sm sm:text-base"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">{t('download')}</span>
        </button>
      </motion.div>

      {/* Editor and Preview */}
      <div className={`grid gap-4 lg:gap-6 ${
        isMobile ? 'grid-cols-1' : 'lg:grid-cols-2'
      }`}>
        {/* Code Editor */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={`${isMobile ? 'order-2' : ''}`}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 h-[400px] sm:h-[500px] lg:h-[600px]">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold flex items-center space-x-2">
                <Code2 className="w-5 h-5" />
                <span>{t('htmlCode')}</span>
              </h3>
            </div>
            <div className="p-0 h-[calc(100%-80px)]">
              <textarea
                value={htmlCode}
                onChange={(e) => setHtmlCode(e.target.value)}
                className="w-full h-full p-4 font-mono text-sm bg-gray-50 dark:bg-gray-900 border-0 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-b-lg"
                placeholder={t('writeHtmlPlaceholder')}
                spellCheck={false}
              />
            </div>
          </div>
        </motion.div>

        {/* Live Preview */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`${isMobile ? 'order-1' : ''}`}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 h-[400px] sm:h-[500px] lg:h-[600px]">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold flex items-center space-x-2">
                <Eye className="w-5 h-5" />
                <span>{t('livePreview')}</span>
                <AnimatePresence>
                  {isRunning && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                    />
                  )}
                </AnimatePresence>
              </h3>
            </div>
            <div className="p-0 h-[calc(100%-80px)]">
              <iframe
                ref={iframeRef}
                srcDoc={htmlCode}
                className="w-full h-full border-0 bg-white rounded-b-lg"
                sandbox="allow-scripts"
                title={t('htmlPreviewTitle')}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tips Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg border border-blue-200 dark:border-blue-800 p-4 sm:p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Palette className="w-5 h-5" />
              <span>{t('htmlTips')}</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2 text-sm sm:text-base">{t('structureElements')}</h4>
              <ul className="space-y-1 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                <li>• &lt;html&gt; - {t('rootElement')}</li>
                <li>• &lt;head&gt; - {t('metadata')}</li>
                <li>• &lt;body&gt; - {t('visibleContent')}</li>
                <li>• &lt;div&gt; - {t('genericContainer')}</li>
                <li>• &lt;section&gt; - {t('contentSection')}</li>
                <li>• &lt;header&gt; - {t('headerContent')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-sm sm:text-base">{t('stylingScripts')}</h4>
              <ul className="space-y-1 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                <li>• {t('useStyleTags')}</li>
                <li>• {t('classForStyling')}</li>
                <li>• {t('idForUnique')}</li>
                <li>• {t('inlineStyles')}</li>
                <li>• {t('scriptForJs')}</li>
                <li>• {t('linkForExternal')}</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}