import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import net from 'node:net'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const isWin = process.platform === 'win32'
const npm = isWin ? 'npm.cmd' : 'npm'

function isPortInUse(port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: '127.0.0.1', port })
    const done = (used) => {
      socket.destroy()
      resolve(used)
    }
    socket.once('connect', () => done(true))
    socket.once('error', () => done(false))
    socket.setTimeout(800, () => done(false))
  })
}

const busy = []
for (const port of [3000, 5173]) {
  if (await isPortInUse(port)) busy.push(port)
}

if (busy.length) {
  console.error('')
  console.error('启动失败：端口已被占用 -> ' + busy.join(', '))
  console.error('')
  console.error('通常是因为另一个 npm run dev 还在运行。请：')
  console.error('  1. 到占用端口的终端按 Ctrl+C 停止')
  console.error('  2. 或执行 netstat -ano | findstr ":3000 :5173" 找到 PID 后用 taskkill /PID <PID> /F 结束')
  console.error('  3. 然后重新运行 npm run dev')
  console.error('')
  process.exit(1)
}

const children = [
  { name: 'backend', cwd: resolve(root, 'backend') },
  { name: 'frontend', cwd: resolve(root, 'frontend') }
].map(({ name, cwd }) => {
  const child = spawn(npm, ['run', 'dev'], {
    cwd,
    stdio: 'inherit',
    shell: isWin
  })
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] 异常退出（码 ${code}），正在关闭其他服务…`)
      shutdown()
    }
  })
  return child
})

let stopping = false
function shutdown() {
  if (stopping) return
  stopping = true
  for (const child of children) {
    if (isWin && child.pid) {
      spawn('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
    } else {
      child.kill()
    }
  }
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
