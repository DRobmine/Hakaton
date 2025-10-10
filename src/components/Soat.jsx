// File: HtmlSuperAnimatedTest.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const topics = [
  {
    id: "text",
    titleKey: "textTagsTitle",
    questions: [
      { 
        qKey: "h1TagQuestion",
        aKey: "h1TagAnswer",
        optionsKey: "h1TagOptions"
      },
      { 
        qKey: "pTagQuestion",
        aKey: "pTagAnswer",
        optionsKey: "pTagOptions"
      },
      { 
        qKey: "strongTagQuestion",
        aKey: "strongTagAnswer",
        optionsKey: "strongTagOptions"
      },
      { 
        qKey: "emTagQuestion",
        aKey: "emTagAnswer",
        optionsKey: "emTagOptions"
      },
      { 
        qKey: "brTagQuestion",
        aKey: "brTagAnswer",
        optionsKey: "brTagOptions"
      },
      { 
        qKey: "blockquoteQuestion",
        aKey: "blockquoteAnswer",
        optionsKey: "blockquoteOptions"
      },
    ],
  },
  {
    id: "media",
    titleKey: "mediaTagsTitle",
    questions: [
      { 
        qKey: "aTagQuestion",
        aKey: "aTagAnswer",
        optionsKey: "aTagOptions"
      },
      { 
        qKey: "imgTagQuestion",
        aKey: "imgTagAnswer",
        optionsKey: "imgTagOptions"
      },
      { 
        qKey: "altAttributeQuestion",
        aKey: "altAttributeAnswer",
        optionsKey: "altAttributeOptions"
      },
      { 
        qKey: "videoTagQuestion",
        aKey: "videoTagAnswer",
        optionsKey: "videoTagOptions"
      },
      { 
        qKey: "audioTagQuestion",
        aKey: "audioTagAnswer",
        optionsKey: "audioTagOptions"
      },
      { 
        qKey: "figureTagQuestion",
        aKey: "figureTagAnswer",
        optionsKey: "figureTagOptions"
      },
    ],
  },
  {
    id: "table",
    titleKey: "tableTagsTitle",
    questions: [
      { 
        qKey: "tableTagQuestion",
        aKey: "tableTagAnswer",
        optionsKey: "tableTagOptions"
      },
      { 
        qKey: "trTagQuestion",
        aKey: "trTagAnswer",
        optionsKey: "trTagOptions"
      },
      { 
        qKey: "thTagQuestion",
        aKey: "thTagAnswer",
        optionsKey: "thTagOptions"
      },
      { 
        qKey: "tdTagQuestion",
        aKey: "tdTagAnswer",
        optionsKey: "tdTagOptions"
      },
      { 
        qKey: "colspanQuestion",
        aKey: "colspanAnswer",
        optionsKey: "colspanOptions"
      },
      { 
        qKey: "scopeAttributeQuestion",
        aKey: "scopeAttributeAnswer",
        optionsKey: "scopeAttributeOptions"
      },
    ],
  },
  {
    id: "form",
    titleKey: "formTagsTitle",
    questions: [
      { 
        qKey: "formTagQuestion",
        aKey: "formTagAnswer",
        optionsKey: "formTagOptions"
      },
      { 
        qKey: "inputTagQuestion",
        aKey: "inputTagAnswer",
        optionsKey: "inputTagOptions"
      },
      { 
        qKey: "textareaTagQuestion",
        aKey: "textareaTagAnswer",
        optionsKey: "textareaTagOptions"
      },
      { 
        qKey: "selectTagQuestion",
        aKey: "selectTagAnswer",
        optionsKey: "selectTagOptions"
      },
      { 
        qKey: "buttonTagQuestion",
        aKey: "buttonTagAnswer",
        optionsKey: "buttonTagOptions"
      },
      { 
        qKey: "requiredAttributeQuestion",
        aKey: "requiredAttributeAnswer",
        optionsKey: "requiredAttributeOptions"
      },
    ],
  },
];

export default function HtmlSuperAnimatedTest() {
  const [topic, setTopic] = useState(null);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const { t } = useTranslation();

  const startTest = (t) => {
    setTopic(t);
    setStep(0);
    setScore(0);
    setAnswered(false);
    setShowResult(false);
  };

  const handleAnswer = async (opt) => {
    if (answered) return;
    
    const currentQuestion = topic.questions[step];
    const correctAnswer = t(currentQuestion.aKey);
    
    if (opt === correctAnswer) setScore(score + 1);
    setAnswered(true);

    setTimeout(() => {
      if (step + 1 < topic.questions.length) {
        setStep(step + 1);
        setAnswered(false);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen dark:from-blue-900/10 text-white flex flex-col items-center justify-center p-8 overflow-hidden relative">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <AnimatePresence mode="wait">
        {!topic ? (
          <motion.div
            key="topics"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl z-10"
          >
            <h1 className="text-4xl font-extrabold mb-10 text-center text-white">
              {t('htmlTestTitle')}
            </h1>

            <p className="text-center text-gray-300 mb-8 text-lg">
              {t('chooseTopic')}
            </p>

            <div className="flex flex-col gap-6">
              {topics.map((topicItem, i) => (
  <motion.div
    key={topicItem.id}
    whileHover={{
      scale: 1.03,
      boxShadow: "0 0 25px rgba(255,255,255,0.3)",
    }}
    whileTap={{ scale: 0.97 }}
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: i * 0.1 }}
    onClick={() => startTest(topicItem)}
    className="cursor-pointer border border-gray-700 rounded-2xl p-6 dark:from-blue-500/10 hover:border-white transition-all"
  >
    <motion.h2
      animate={{ opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="text-lg font-semibold text-gray-300"
    >
      {i + 1}-{t('topic')}
    </motion.h2>
    <p className="text-xl font-bold text-white mt-1">
      {t(topicItem.titleKey)}
    </p>
  </motion.div>
))}
            </div>
          </motion.div>
        ) : showResult ? (
          <motion.div
            key="result"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="dark:from-blue-500/10 border border-gray-800 p-10 rounded-3xl text-center shadow-2xl max-w-md"
          >
            <h2 className="text-3xl font-bold mb-4">{t('testCompleted')}</h2>
            <p className="text-xl mb-6 text-gray-300">
              {t('yourScore')} <span className="text-white font-bold">{score}</span> /{" "}
              {topic.questions.length}
            </p>
            <button
              onClick={() => setTopic(null)}
              className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-300 transition-all"
            >
              {t('restart')}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="test"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="dark:from-blue-500/10 border border-gray-800 p-8 rounded-3xl shadow-2xl w-full max-w-2xl z-10"
          >
            <h2 className="text-3xl font-bold text-center mb-6 text-white">
              {t(topic.titleKey)}
            </h2>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-semibold text-gray-200 mb-6 text-lg">
                {step + 1}. {t(topic.questions[step].qKey)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t(topic.questions[step].optionsKey, { returnObjects: true }).map((opt) => (
                  <motion.button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={
                      answered && opt === t(topic.questions[step].aKey)
                        ? { scale: [1, 1.05, 1], boxShadow: "0 0 20px #22c55e" }
                        : answered && opt !== t(topic.questions[step].aKey)
                        ? { scale: [1, 0.95, 1], boxShadow: "0 0 20px #ef4444" }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                    className={`px-4 py-3 rounded-xl text-sm font-medium border transition-all duration-200 ${
                      answered
                        ? opt === t(topic.questions[step].aKey)
                          ? "bg-green-600 text-white border-green-500"
                          : "bg-red-700 text-white border-red-500"
                        : "dark:from-blue-700/10 text-gray-200 border-gray-700 hover:dark:from-blue-400/10 hover:border-white"
                    }`}
                  >
                    {opt}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <p className="mt-6 text-center text-gray-400">
              {t('score')}: <span className="font-bold text-white">{score}</span> /{" "}
              {topic.questions.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}