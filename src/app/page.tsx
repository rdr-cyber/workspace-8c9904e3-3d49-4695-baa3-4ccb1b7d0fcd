'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { CalendarDays, Eye, PenSquare, Trash2 } from 'lucide-react'

// Mock data for demonstration
const mockPosts = [
  {
    id: '1',
    title: 'Getting Started with Next.js 15',
    content: 'Next.js 15 introduces exciting new features that make building full-stack applications easier than ever...',
    published: true,
    createdAt: '2024-01-15T10:30:00Z',
    author: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  },
  {
    id: '2',
    title: 'Building a Blog with Prisma and SQLite',
    content: 'In this tutorial, we\'ll explore how to create a full-stack blog application using Prisma ORM with SQLite...',
    published: true,
    createdAt: '2024-01-14T15:45:00Z',
    author: {
      name: 'Jane Smith',
      email: 'jane@example.com'
    }
  },
  {
    id: '3',
    title: 'Understanding TypeScript in 2024',
    content: 'TypeScript continues to evolve with new features that improve developer productivity and code safety...',
    published: false,
    createdAt: '2024-01-13T09:20:00Z',
    author: {
      name: 'Mike Johnson',
      email: 'mike@example.com'
    }
  }
]

export default function Home() {
  const router = useRouter()
  
  const handleRedirect = (path: string) => {
    router.push(path)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative w-8 h-8">
              <img
                src="/logo.svg"
                alt="Blog Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold">DevBlog</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => handleRedirect('/login')}>Login</Button>
            <Button onClick={() => handleRedirect('/signup')}>Sign Up</Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h2 className="text-4xl font-bold mb-4">Welcome to DevBlog</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Share your thoughts, ideas, and experiences with the developer community
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" onClick={() => handleRedirect('/signup')}>Start Writing</Button>
            <Button variant="outline" size="lg">Explore Posts</Button>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-12">
          <h3 className="text-2xl font-bold mb-6">Latest Posts</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mockPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {post.author.name?.charAt(0).toUpperCase() || 'A'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{post.author.name}</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <CalendarDays className="h-3 w-3" />
                          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant={post.published ? "default" : "secondary"}>
                      {post.published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3 mb-4">
                    {post.content}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Read More
                    </Button>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <PenSquare className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-12 bg-muted/50 rounded-lg">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Share Your Story?</h3>
            <p className="text-muted-foreground mb-6">
              Join our community of developers and start sharing your knowledge today
            </p>
            <Button size="lg" onClick={() => handleRedirect('/signup')}>
              Create Your Account
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 DevBlog. Built with Next.js 15 and TypeScript.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}