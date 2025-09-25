const express = require('express')
const sqlite3 = require('sqlite3')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors()) // 允许前端跨域请求

// 初始化 SQLite 数据库（新增 nickname 字段）
const db = new sqlite3.Database('./users.db')
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  nickname TEXT,
  password TEXT
)`)

// 注册接口
app.post('/api/register', async (req, res) => {
  const { email, password, nickname } = req.body
  if (!email || !password || !nickname) {
    return res.status(400).json({ error: '邮箱、昵称和密码必填' })
  }

  try {
    const hashed = await bcrypt.hash(password, 10)
    db.run(
      'INSERT INTO users (email, nickname, password) VALUES (?, ?, ?)',
      [email, nickname, hashed],
      (err) => {
        if (err) {
          console.error(err)
          return res.status(400).json({ error: '用户已存在或数据库错误' })
        }
        res.json({ message: '注册成功' })
      }
    )
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: '服务器错误' })
  }
})


// 登录接口
app.post('/api/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: '邮箱和密码必填' })
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (!user) return res.status(400).json({ error: '用户不存在' })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ error: '密码错误' })

    // 生成 JWT，包含昵称
    const token = jwt.sign(
      { id: user.id, email: user.email, nickname: user.nickname },
      'SECRET_KEY',
      { expiresIn: '1h' }
    )

    res.json({
      message: '登录成功',
      token,
      user: { id: user.id, email: user.email, nickname: user.nickname }
    })
  })
})

// 启动服务
app.listen(3001, () => {
  console.log('✅ 后端运行在 http://localhost:3001')
})
