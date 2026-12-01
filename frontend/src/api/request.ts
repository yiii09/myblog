export interface ApiResult<T> {
  code: number
  message: string
  data: T
}

export class ApiRequestError extends Error {
  constructor(message: string, public status: number) {
    super(message)
  }
}

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('readingnotes_token')
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined)
  }
  if (token) headers.Authorization = `Bearer ${token}`

  let response: Response
  try {
    response = await fetch(`/api${path}`, { ...options, headers })
  } catch {
    throw new ApiRequestError('网络异常，请稍后重试', 0)
  }

  const payload = (await response.json().catch(() => null)) as ApiResult<T> | null
  if (!payload) {
    throw new ApiRequestError('服务器返回异常', response.status)
  }
  if (!response.ok || payload.code !== 0) {
    if (response.status === 401) localStorage.removeItem('readingnotes_token')
    throw new ApiRequestError(payload.message || '请求失败', response.status)
  }
  return payload.data
}
