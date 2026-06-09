import { BadgeCheck } from 'lucide-react'

function Header() {
  return (
    <header className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-shanda-blue to-shanqing-green rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">羽</span>
              </div>
              <span className="text-xl font-bold text-gray-800">山大校友-山青浩然羽毛球初学者网站</span>
            </div>
          </div>
          <nav className="flex items-center space-x-1">
            <button className="px-4 py-2 bg-shanda-blue text-white rounded-t-lg font-semibold">主页</button>
            <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-semibold">课程大纲</button>
            <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-semibold">教练排班</button>
            <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-semibold">关于我们</button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
