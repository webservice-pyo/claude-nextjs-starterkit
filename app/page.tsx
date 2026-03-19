import Link from "next/link"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Github, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* 히어로 섹션 */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-muted">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <Badge>Next.js 15 + React 19</Badge>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                프로덕션 레디 스타터킷
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                TailwindCSS v4, shadcn/ui, Zustand과 함께 즉시 프로젝트를 시작할 수 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    대시보드
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 기능 섹션 */}
        <section className="w-full py-12 md:py-24">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-12">주요 기능</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardHeader>
                    <div className="flex items-center space-x-2 mb-2">
                      {feature.icon}
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="w-full py-12 md:py-24 bg-muted">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-2xl md:text-4xl font-bold">지금 바로 시작하세요</h2>
            <p className="max-w-xl text-muted-foreground">
              이 스타터킷을 클론하여 프로덕션급 애플리케이션 개발을 시작하세요.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">시작하기</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

// 기능 목록
const features = [
  {
    title: "Next.js 15",
    description: "최신 Next.js App Router와 React 19 지원",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "TailwindCSS v4",
    description: "설정 파일 없이 강력한 CSS 유틸리티",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "shadcn/ui",
    description: "재사용 가능한 UI 컴포넌트 라이브러리",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "상태 관리",
    description: "Zustand를 통한 간단한 전역 상태 관리",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "폼 처리",
    description: "React Hook Form + Zod 조합",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "다크모드",
    description: "next-themes를 이용한 테마 전환",
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
]
