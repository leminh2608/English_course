'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, Globe2, Users, Trophy, BookOpen, Target, ChartLine } from 'lucide-react'
import { MainLayout } from '@/components/layout'
import { ThemeProvider } from '@/contexts/theme-context'
import { AuthProvider } from '@/components/providers/session-provider'
import { Toaster } from '@/components/ui/sonner'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function AboutPage() {
  const router = useRouter()

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-blue-500" />,
      title: "Comprehensive Learning Path",
      description: "From beginner to advanced levels (A1-C2), with structured curriculum aligned to international standards."
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "Expert Native Teachers",
      description: "Learn from qualified native English speakers with TESOL/CELTA certification and years of experience."
    },
    {
      icon: <Globe2 className="h-8 w-8 text-purple-500" />,
      title: "Interactive Live Sessions",
      description: "Practice speaking and listening in real-time with teachers and fellow students worldwide."
    },
    {
      icon: <Target className="h-8 w-8 text-red-500" />,
      title: "Personalized Learning",
      description: "AI-powered system adapts to your learning style and pace, focusing on areas you need most."
    },
    {
      icon: <ChartLine className="h-8 w-8 text-orange-500" />,
      title: "Progress Tracking",
      description: "Detailed analytics and progress reports to monitor your improvement and achievements."
    },
    {
      icon: <Trophy className="h-8 w-8 text-yellow-500" />,
      title: "Certification",
      description: "Earn internationally recognized certificates upon completing each proficiency level."
    }
  ]

  return (
    <ThemeProvider defaultTheme={{ mode: 'system', variant: 'default' }}>
      <AuthProvider>
        <MainLayout>
          <div className="container mx-auto px-4 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Transform Your English Journey
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of learners worldwide in our innovative online English learning platform,
                designed to help you achieve fluency with confidence.
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            >
              {features.map((feature, index) => (
                <motion.div key={index} variants={item}>
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <div className="max-w-2xl mx-auto mb-8">
                <h2 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h2>
                <p className="text-muted-foreground mb-6">
                  Get in touch with our team to learn more about our courses and find the perfect learning path for you.
                </p>
                <Button
                  onClick={() => router.push('/contact')}
                  className="group bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </div>
          <Toaster />
        </MainLayout>
      </AuthProvider>
    </ThemeProvider>
  )
}