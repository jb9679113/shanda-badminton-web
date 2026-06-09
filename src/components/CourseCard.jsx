import { PlayCircle } from 'lucide-react'

function CourseCard({ course }) {
  return (
    <div className="bg-gradient-to-br from-shanda-blue to-blue-800 rounded-xl p-4 text-white shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="bg-white/20 px-3 py-1 rounded-full text-sm">哔哩哔哩课程合作</span>
      </div>
      <h3 className="text-xl font-bold mb-2">{course.title}</h3>
      <p className="text-blue-100 text-sm mb-4 line-clamp-2">{course.keyPoints[0]}</p>
      <a
        href={course.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center space-x-2 bg-shanqing-green hover:bg-green-400 px-4 py-2 rounded-lg font-semibold transition-colors"
      >
        <PlayCircle className="w-5 h-5" />
        <span>观看视频教程</span>
      </a>
    </div>
  )
}

export default CourseCard
