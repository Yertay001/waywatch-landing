
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white font-sans">
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <motion.img
          src="/logo-waywatch.png"
          alt="WayWatch Logo"
          className="w-28 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />
        <motion.h1
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          WayWatch — AI Road Safety
        </motion.h1>
        <p className="max-w-xl text-gray-300 mb-8">
          WayWatch помогает городским службам и водителям решать проблему контроля дефектов дорог. Наше приложение на основе искусственного интеллекта автоматически определяет ямы и повреждения дорожного покрытия через камеру смартфона.
        </p>
        <div className="flex gap-4">
          <a href="#download" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-3 rounded-2xl shadow-lg">
            Скачать приложение
          </a>
          <a href="#how" className="border border-blue-500 text-blue-400 hover:bg-blue-800/30 text-lg px-6 py-3 rounded-2xl">
            Узнать больше
          </a>
        </div>
      </section>

      <section id="how" className="py-24 bg-gradient-to-b from-black to-gray-950 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Как это работает</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-900/60 border border-gray-800 text-center p-8 rounded-2xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">📷</div>
              <h3 className="text-2xl font-semibold text-white">1. Запусти запись</h3>
              <p className="text-gray-400">Используй камеру смартфона для анализа дороги.</p>
            </div>
          </div>
          <div className="bg-gray-900/60 border border-gray-800 text-center p-8 rounded-2xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">🤖</div>
              <h3 className="text-2xl font-semibold text-white">2. AI анализирует</h3>
              <p className="text-gray-400">Система автоматически определяет повреждения и ямы.</p>
            </div>
          </div>
          <div className="bg-gray-900/60 border border-gray-800 text-center p-8 rounded-2xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">📍</div>
              <h3 className="text-2xl font-semibold text-white">3. Получи отчет</h3>
              <p className="text-gray-400">Местоположение и изображение дефекта сохраняются на карте.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-gray-950 to-black px-6 relative overflow-hidden">
        <h2 className="text-4xl font-bold text-center mb-12">Карта дефектов</h2>
        <div className="relative w-full max-w-5xl mx-auto h-[420px] bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
          <img src="/map-sample.svg" alt="Map Simulation" className="absolute inset-0 w-full h-full object-cover opacity-70" />
          <div style={{top:"30%", left:"40%"}} className="absolute text-red-500 flex flex-col items-center">
            <div className="text-yellow-400 drop-shadow-md">📍</div>
            <p className="text-xs text-gray-300 mt-1">Яма 1</p>
          </div>
          <div style={{top:"60%", left:"70%"}} className="absolute text-red-500 flex flex-col items-center">
            <div className="text-yellow-400 drop-shadow-md">📍</div>
            <p className="text-xs text-gray-300 mt-1">Яма 2</p>
          </div>
          <div style={{top:"50%", left:"20%"}} className="absolute text-red-500 flex flex-col items-center">
            <div className="text-yellow-400 drop-shadow-md">📍</div>
            <p className="text-xs text-gray-300 mt-1">Яма 3</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-gray-950 to-black px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Интерфейс WayWatch</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <img src="/app1.png" alt="App Screenshot 1" className="w-72 rounded-2xl shadow-2xl" />
          <img src="/app2.png" alt="App Screenshot 2" className="w-72 rounded-2xl shadow-2xl" />
          <img src="/app3.png" alt="App Screenshot 3" className="w-72 rounded-2xl shadow-2xl" />
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-black to-gray-950 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Преимущества WayWatch</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["AI-распознавание дефектов", "Удобный интерфейс", "Поддержка GPS и карт", "Ручное добавление ям", "Отчёты для служб", "Экономия времени и ресурсов"].map((f,i)=>(
            <div key={i} className="bg-gray-900/60 border border-gray-800 text-center p-8 rounded-2xl">
              <p className="text-lg text-gray-300">{f}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="download" className="py-24 bg-gradient-to-b from-gray-950 to-black px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">Скачай WayWatch</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Установи приложение и начни улучшать качество дорог в своем городе уже сегодня.</p>
        <div className="flex justify-center gap-6 mb-6">
          <a href="/app-debug.apk" download className="inline-block">
            <img src="/googleplay-badge.svg" alt="Google Play" className="w-40 inline-block" />
          </a>
          <a href="/app-debug.apk" download className="inline-block">
            <img src="/appstore-badge.svg" alt="App Store" className="w-40 inline-block" />
          </a>
        </div>
        <a href="https://t.me/yera6668" target="_blank" rel="noreferrer" className="text-gray-400">Связаться в Telegram: @yera6668</a>
      </section>

      <footer className="py-10 text-center text-gray-500 text-sm border-t border-gray-800">
        <span className="inline-block w-4 h-4 mr-2">📱</span>
        © 2025 WayWatch — All rights reserved
      </footer>
    </div>
  );
}
