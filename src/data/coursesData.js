export const courses = [
  {
    id: 1,
    title: "基础步法入门",
    keyPoints: [
      "羽毛球基础步法是移动的核心，决定击球质量",
      "学习并步、交叉步、垫步等基本步法",
      "步法练习需注重节奏感和爆发力"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1xx411c7mY",
    category: "步法"
  },
  {
    id: 2,
    title: "正手高远球",
    keyPoints: [
      "正手高远球是后场进攻的基础技术",
      "注意侧身转体、挥拍轨迹和击球点控制",
      "发力顺序：腿→腰→肩→臂→腕"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1xt411o7mN",
    category: "后场技术"
  },
  {
    id: 3,
    title: "网前小球技术",
    keyPoints: [
      "网前小球是控制对手的关键技术",
      "掌握搓球、勾对角、挑球等技巧",
      "注重手感细腻和落点精准"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1rt411o7aX",
    category: "网前技术"
  },
  {
    id: 4,
    title: "发球规范",
    keyPoints: [
      "发球是每一分的开始，至关重要",
      "学习正手发球和反手发球两种方式",
      "注意发球高度和落点变化"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1st411o7wQ",
    category: "发球"
  },
  {
    id: 5,
    title: "反手击球技术",
    keyPoints: [
      "反手击球是应对后场反手区的必备技术",
      "掌握反手高远球、吊球和杀球",
      "注意握拍转换和发力方式"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1wt411o7vY",
    category: "后场技术"
  },
  {
    id: 6,
    title: "杀球技巧",
    keyPoints: [
      "杀球是最具攻击性的得分手段",
      "学习重杀、点杀、轻杀等不同杀球方式",
      "注意起跳时机和击球点选择"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1xt411o7pN",
    category: "进攻技术"
  },
  {
    id: 7,
    title: "接发球技巧",
    keyPoints: [
      "接发球直接影响回合的主动权",
      "观察对手发球习惯和预判线路",
      "掌握推、挑、扑等接发技术"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1zt411o7qN",
    category: "接发球"
  },
  {
    id: 8,
    title: "双打配合基础",
    keyPoints: [
      "双打注重两人配合和站位轮转",
      "学习前后站位和左右分边策略",
      "培养沟通意识和补位能力"
    ],
    videoUrl: "https://www.bilibili.com/video/BV1xt411o7sN",
    category: "双打"
  }
];

export const categories = ["步法", "后场技术", "网前技术", "发球", "进攻技术", "接发球", "双打"];

export function getCoursesByCategory(category) {
  if (!category || category === "全部") {
    return courses;
  }
  return courses.filter(course => course.category === category);
}

export function getCourseById(id) {
  return courses.find(course => course.id === parseInt(id));
}
