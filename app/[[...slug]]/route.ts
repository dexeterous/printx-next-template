import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const siteRoot = path.join(process.cwd(), 'site')

const contentTypes: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function isUnsafeSegment(segment: string) {
  return segment === '..' || segment.includes('/') || segment.includes('\\\\')
}

function resolveStaticPath(slug: string[] = []) {
  if (slug.some(isUnsafeSegment)) return null

  const requestPath = slug.join('/')
  if (!requestPath) return path.join(siteRoot, 'index.html')
  if (requestPath.endsWith('.html') || requestPath === 'robots.txt') {
    return path.join(siteRoot, requestPath)
  }

  const extension = path.extname(requestPath)
  if (extension) return path.join(siteRoot, requestPath)

  return path.join(siteRoot, requestPath, 'index.html')
}

async function serveFile(filePath: string, status = 200) {
  const body = await readFile(filePath)
  const extension = path.extname(filePath).toLowerCase()
  const contentType = contentTypes[extension] ?? 'application/octet-stream'

  return new NextResponse(body, {
    status,
    headers: {
      'Content-Type': contentType,
    },
  })
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await context.params
  const filePath = resolveStaticPath(slug)

  if (filePath) {
    try {
      return await serveFile(filePath)
    } catch {
      // Fall through to the cloned Webflow 404 page below.
    }
  }

  return serveFile(path.join(siteRoot, '404.html'), 404)
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const response = await GET(request, context)
  return new NextResponse(null, {
    status: response.status,
    headers: response.headers,
  })
}
