import { useState } from 'react'
import Header from './components/Header'
import CourseCard from './components/CourseCard'
import HomeSchedule from './components/HomeSchedule'
import Courses from './components/Courses'
import Schedule from './components/Schedule'
import { courses } from './data/coursesData'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <div className="min-h-screen">
      <Header />
      
      {activeTab === 'home' && (
        <div 
          className="min-h-screen bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1544569194-a7d51606405a?w=1920&h=1080&fit=crop')` 
          }}
        >
          <div className="bg-black/30 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="bg-blue-500/90 text-white px-4 py-3 rounded-lg mb-6 inline-block">
                <span className="font-semibold">内容源自: </span>
                <span>哔哩哔哩（大G羽毛球）(UID: 1423436652)</span>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-white mb-4">哔哩哔哩课程合作</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {courses.slice(0, 4).map(course => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                </div>
                
                <div>
                  <HomeSchedule />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
          <nav className="bg-white shadow-sm sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('home')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'home'
                      ? 'border-shanda-blue text-shanda-blue'
                      : 'border-transparent text-gray-600 hover:text-shanda-blue'
                  }`}
                >
                  主页
                </button>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'courses'
                      ? 'border-shanda-blue text-shanda-blue'
                      : 'border-transparent text-gray-600 hover:text-shanda-blue'
                  }`}
                >
                  课程导学
                </button>
                <button
                  onClick={() => setActiveTab('schedule')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'schedule'
                      ? 'border-shanqing-green text-shanqing-green'
                      : 'border-transparent text-gray-600 hover:text-shanqing-green'
                  }`}
                >
                  教练排班
                </button>
              </div>
            </div>
          </nav>
          <main className="max-w-6xl mx-auto px-4 py-8">
            <Courses />
          </main>
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
          <nav className="bg-white shadow-sm sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('home')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'home'
                      ? 'border-shanda-blue text-shanda-blue'
                      : 'border-transparent text-gray-600 hover:text-shanda-blue'
                  }`}
                >
                  主页
                </button>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'courses'
                      ? 'border-shanda-blue text-shanda-blue'
                      : 'border-transparent text-gray-600 hover:text-shanda-blue'
                  }`}
                >
                  课程导学
                </button>
                <button
                  onClick={() => setActiveTab('schedule')}
                  className={`py-4 px-6 font-semibold transition-colors duration-200 border-b-2 ${
                    activeTab === 'schedule'
                      ? 'border-shanqing-green text-shanqing-green'
                      : 'border-transparent text-gray-600 hover:text-shanqing-green'
                  }`}
                >
                  教练排班
                </button>
              </div>
            </div>
          </nav>
          <main className="max-w-6xl mx-auto px-4 py-8">
            <Schedule />
          </main>
        </div>
      )}

      <footer className="bg-shanda-blue text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-6 text-sm">
          <span>Contact Us</span>
          <span>|</span>
          <span>GitHub</span>
          <span>|</span>
          <span>Vercel</span>
          <span>|</span>
          <span>Powered by Supabase</span>
          <span>|</span>
          <span>Shanda Alumni</span>
        </div>
      </footer>
    </div>
  )
}

export default App
