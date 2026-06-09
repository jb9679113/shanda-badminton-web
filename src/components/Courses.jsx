import { useState } from 'react'
import { PlayCircle, CheckCircle, Tag } from 'lucide-react'
import { courses, categories } from '../data/coursesData'

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const filteredCourses = selectedCategory === '全部'
    ? courses
    : courses.filter(course => course.category === selectedCategory)

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">初学者课程导学</h2>
        <p className="text-gray-600">基于B站「大G羽毛球」专业教学内容，为初学者精心整理</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedCategory('全部')}
          className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
            selectedCategory === '全部'
              ? 'bg-shanda-blue text-white'
              : 'bg-white text-gray-600 hover:bg-blue-50'
          }`}
        >
          全部 ({courses.length})
        </button>
        {categories.map(category => {
          const count = courses.filter(c => c.category === category).length
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === category
                  ? 'bg-shanda-blue text-white'
                  : 'bg-white text-gray-600 hover:bg-blue-50'
              }`}
            >
              {category} ({count})
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div
            key={course.id}
            className="card group"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="badge badge-primary flex items-center">
                <Tag className="w-3 h-3 mr-1" />
                {course.category}
              </span>
              <a
                href={course.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-shanqing-green hover:text-shanqing-green-light transition-colors"
              >
                <PlayCircle className="w-5 h-5 mr-1" />
                <span className="text-sm font-medium">观看视频</span>
              </a>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{course.title}</h3>
            <ul className="space-y-2">
              {course.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start text-gray-600">
                  <CheckCircle className="w-4 h-4 text-shanqing-green mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Courses
