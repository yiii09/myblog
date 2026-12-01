import bcrypt from 'bcryptjs'
import { prisma } from '../src/prisma.js'

async function main() {
  const username = process.env.ADMIN_USERNAME || 'admin'
  const password = process.env.ADMIN_PASSWORD || 'admin123'

  await prisma.admin.upsert({
    where: { username },
    update: { passwordHash: bcrypt.hashSync(password, 10) },
    create: { username, passwordHash: bcrypt.hashSync(password, 10) }
  })

  const books = [
    { name: '置身事内', author: '兰小欢', category: '社会科学', intro: '中国政府与经济发展的运作逻辑' },
    { name: '人类简史', author: '尤瓦尔·赫拉利', category: '历史', intro: '从认知革命到科学革命的宏大叙事' },
    { name: '被讨厌的勇气', author: '岸见一郎', category: '心理学', intro: '阿德勒心理学视角下的自我接纳' }
  ]

  for (const book of books) {
    await prisma.book.upsert({
      where: { name: book.name },
      update: {},
      create: book
    })
  }

  const demoNotes = [
    {
      bookName: '置身事内',
      author: '兰小欢',
      category: '社会科学',
      position: '第一章 地方政府权力与事务',
      progress: 35,
      rating: 5,
      summary: '理解地方政府的行为逻辑，是理解中国经济的一把钥匙。',
      content: `这一章最打动我的地方，是作者把"政府"从一个抽象概念还原成了有具体激励约束的行动者。

地方政府既要发展经济，又要维持财政平衡，土地财政、招商引资背后都有清晰的动机。以前读新闻常常觉得矛盾，现在能看懂其中的底层逻辑。

摘录：了解现实，才能理解政策。`
    },
    {
      bookName: '人类简史',
      author: '尤瓦尔·赫拉利',
      category: '历史',
      position: '第二部分 农业革命',
      progress: 60,
      rating: 4,
      summary: '农业革命究竟是人类的进步，还是一场精心包装的陷阱？',
      content: `作者提出一个反直觉的观点：农业革命让人类人口暴增，但个体生活质量反而下降。

小麦驯化了人类，而不是人类驯化了小麦。这个比喻很锋利，也让我重新思考"进步"这个词的定义——从群体看是扩张，从个体看未必是幸福。

值得反复咀嚼的一章。`
    },
    {
      bookName: '被讨厌的勇气',
      author: '岸见一郎',
      category: '心理学',
      position: '第三夜 获得幸福的勇气',
      progress: 100,
      rating: 5,
      summary: '所有的烦恼都是人际关系的烦恼，自由就是被别人讨厌。',
      content: `阿德勒的"课题分离"给了我很大启发：把"我的课题"和"别人的课题"分开，别人怎么看我，是别人的课题。

这本书读起来像一场对话，一开始觉得观点激进，慢慢才体会到其中的温柔——它不是让人变得冷漠，而是让人从讨好中解放出来。

读完想做一个不那么"乖"的人。`
    }
  ]

  const existing = await prisma.note.count()
  if (existing === 0) {
    for (const note of demoNotes) {
      const book = await prisma.book.findUnique({ where: { name: note.bookName } })
      if (!book) continue
      await prisma.note.create({
        data: {
          ...note,
          bookId: book.id,
          views: Math.floor(Math.random() * 80) + 10,
          likes: Math.floor(Math.random() * 20) + 1
        }
      })
    }
  }

  console.log('Seed completed: admin / books / demo notes ready.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
