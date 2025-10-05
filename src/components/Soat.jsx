// File: HtmlSuperAnimatedTest.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const topics = [
  {
    id: "text",
    title: "🧩 Matn teglar",
    questions: [
      { q: "<h1> tegi nima uchun ishlatiladi?", a: "Sarlavha uchun", options: ["Sarlavha uchun", "Rasm uchun", "Paragraf uchun", "Form uchun"] },
      { q: "<p> tegi nima qiladi?", a: "Paragraf (matn bloki) yaratadi", options: ["Paragraf (matn bloki) yaratadi", "Sarlavha yozadi", "Rasm joylaydi", "Form yaratadi"] },
      { q: "<strong> tegi nima qiladi?", a: "Matnni qalin qiladi", options: ["Matnni kursiv qiladi", "Matnni qalin qiladi", "Matnni yashiradi", "Matnni o‘chiradi"] },
      { q: "<em> tegi nima?", a: "Matnni kursiv (ta’kidlangan) qiladi", options: ["Matnni kursiv (ta’kidlangan) qiladi", "Matnni qalin qiladi", "Rang beradi", "Link yaratadi"] },
      { q: "<br> tegi nima qiladi?", a: "Yangi qatorga o‘tadi", options: ["Yangi qatorga o‘tadi", "Bo‘sh joy qo‘shadi", "Matnni o‘chiradi", "Rang beradi"] },
      { q: "<blockquote> nima uchun?", a: "Iqtibos uchun", options: ["Iqtibos uchun", "Rasm joylash uchun", "Form uchun", "Link yaratish uchun"] },
    ],
  },
  {
    id: "media",
    title: "🌐 Link va Media teglar",
    questions: [
      { q: "<a> tegi nima?", a: "Havola (link) yaratadi", options: ["Havola (link) yaratadi", "Rasm joylaydi", "Jadval yaratadi", "Sarlavha yozadi"] },
      { q: "<img> tegi nima qiladi?", a: "Rasm joylash uchun", options: ["Rasm joylash uchun", "Audio uchun", "Video uchun", "Form uchun"] },
      { q: "alt atributi nima uchun kerak?", a: "Rasm yuklanmasa matn ko‘rsatadi", options: ["Rasm yuklanmasa matn ko‘rsatadi", "Rang beradi", "Rasmni kattalashtiradi", "Link yaratadi"] },
      { q: "<video> tegi nima?", a: "Video joylash uchun", options: ["Video joylash uchun", "Matn uchun", "Rasm uchun", "Audio uchun"] },
      { q: "<audio> nima uchun ishlatiladi?", a: "Audio fayl qo‘shish uchun", options: ["Audio fayl qo‘shish uchun", "Video fayl uchun", "Matn uchun", "Form uchun"] },
      { q: "<figure> tegi nima?", a: "Media va izoh uchun konteyner", options: ["Media va izoh uchun konteyner", "Jadval yaratadi", "Link yaratadi", "Matnni o‘chiradi"] },
    ],
  },
  {
    id: "table",
    title: "📊 Jadval teglar",
    questions: [
      { q: "<table> tegi nima?", a: "Jadval yaratadi", options: ["Jadval yaratadi", "Form yaratadi", "Link yaratadi", "Audio joylaydi"] },
      { q: "<tr> tegi nima?", a: "Satr yaratadi", options: ["Satr yaratadi", "Ustun yaratadi", "Rasm joylaydi", "Form yaratadi"] },
      { q: "<th> tegi nima?", a: "Jadval sarlavhasi (header)", options: ["Jadval sarlavhasi (header)", "Satr", "Matn bloki", "Rasm"] },
      { q: "<td> tegi nima?", a: "Jadvaldagi ma’lumot katakchasi", options: ["Jadvaldagi ma’lumot katakchasi", "Sarlavha", "Rasm", "Paragraf"] },
      { q: "colspan atributi nima?", a: "Bir nechta ustunni birlashtiradi", options: ["Bir nechta ustunni birlashtiradi", "Rang beradi", "Matnni o‘chiradi", "Jadvalni yashiradi"] },
      { q: "scope atributi nima qiladi?", a: "Header qamrovini belgilaydi", options: ["Header qamrovini belgilaydi", "Matnni markazga qo‘yadi", "Jadval kengligini belgilaydi", "Rang beradi"] },
    ],
  },
  {
    id: "form",
    title: "📝 Forma teglar",
    questions: [
      { q: "<form> nima uchun?", a: "Forma konteyneri", options: ["Forma konteyneri", "Rasm", "Paragraf", "Link"] },
      { q: "<input> nima?", a: "Foydalanuvchi ma’lumot kiritadi", options: ["Foydalanuvchi ma’lumot kiritadi", "Rasm joylaydi", "Matn ko‘rsatadi", "Link yaratadi"] },
      { q: "<textarea> nima?", a: "Ko‘p qatorli matn maydoni", options: ["Ko‘p qatorli matn maydoni", "Rasm joylaydi", "Jadval yaratadi", "Audio joylaydi"] },
      { q: "<select> tegi nima?", a: "Tanlov ro‘yxatini yaratadi", options: ["Tanlov ro‘yxatini yaratadi", "Tugma yaratadi", "Video qo‘shadi", "Rang beradi"] },
      { q: "<button> nima qiladi?", a: "Tugma yaratadi", options: ["Tugma yaratadi", "Rasm joylaydi", "Formani yopadi", "Jadval yaratadi"] },
      { q: "required atributi nima?", a: "Maydonni majburiy qiladi", options: ["Maydonni majburiy qiladi", "Formani o‘chiradi", "Rang beradi", "Audio qo‘shadi"] },
    ],
  },
];

export default function HtmlSuperAnimatedTest() {
  const [topic, setTopic] = useState(null);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const startTest = (t) => {
    setTopic(t);
    setStep(0);
    setScore(0);
    setAnswered(false);
    setShowResult(false);
  };

  const handleAnswer = (opt) => {
    if (answered) return;
    const q = topic.questions[step];
    if (opt === q.a) setScore(score + 1);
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
              ⚡ HTML Mavzular Test Platformasi
            </h1>

            <div className="flex flex-col gap-6">
              {topics.map((t, i) => (
                <motion.div
                  key={t.id}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 0 25px rgba(255,255,255,0.3)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => startTest(t)}
                  className="cursor-pointer border border-gray-700 rounded-2xl p-6 dark:from-blue-500/10 hover:border-white transition-all"
                >
                  <motion.h2
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-lg font-semibold text-gray-300"
                  >
                    {i + 1}-chi mavzu
                  </motion.h2>
                  <p className="text-xl font-bold text-white mt-1">{t.title}</p>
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
            <h2 className="text-3xl font-bold mb-4">✅ Test Tugadi!</h2>
            <p className="text-xl mb-6 text-gray-300">
              Sizning ballingiz: <span className="text-white font-bold">{score}</span> /{" "}
              {topic.questions.length}
            </p>
            <button
              onClick={() => setTopic(null)}
              className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-300 transition-all"
            >
              🔁 Qayta boshlash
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
              {topic.title}
            </h2>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-semibold text-gray-200 mb-6 text-lg">
                {step + 1}. {topic.questions[step].q}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {topic.questions[step].options.map((opt) => (
                  <motion.button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={
                      answered && opt === topic.questions[step].a
                        ? { scale: [1, 1.05, 1], boxShadow: "0 0 20px #22c55e" }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                    className={`px-4 py-3 rounded-xl text-sm font-medium border transition-all duration-200 ${
                      answered
                        ? opt === topic.questions[step].a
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
              Ball: <span className="font-bold text-white">{score}</span> /{" "}
              {topic.questions.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
