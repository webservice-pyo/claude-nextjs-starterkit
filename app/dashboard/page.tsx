import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Activity, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* 헤더 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground mt-2">
          스타터킷 대시보드에 오신 것을 환영합니다.
        </p>
      </div>

      {/* 통계 카드들 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 메인 콘텐츠 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>빠른 시작</CardTitle>
            <CardDescription>프로젝트를 시작하기 위한 단계들</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickStart.map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>기술 스택</CardTitle>
            <CardDescription>프로젝트에 포함된 주요 라이브러리</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {techStack.map((tech) => (
                <div key={tech.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{tech.name}</span>
                  <Badge variant="secondary">{tech.version}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 알림 */}
      <Card className="border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/20">
        <CardHeader className="flex flex-row items-start space-y-0 gap-4">
          <AlertCircle className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
          <div>
            <CardTitle className="text-amber-900 dark:text-amber-100">
              개발 모드
            </CardTitle>
            <CardDescription className="text-amber-800 dark:text-amber-200">
              현재 개발 모드로 실행 중입니다. npm run dev 명령어로 실행했습니다.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}

// 통계 데이터
const stats = [
  {
    title: "총 사용자",
    value: "1,234",
    change: "전월 대비 +2.5%",
    icon: <Users className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "수익",
    value: "$45,231",
    change: "전월 대비 +12.3%",
    icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "활성 세션",
    value: "542",
    change: "지난 시간 대비 +18%",
    icon: <Activity className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "전월 대비 +0.8%",
    icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
  },
]

// 빠른 시작 항목들
const quickStart = [
  {
    title: "컴포넌트 살펴보기",
    description: "shadcn/ui 컴포넌트를 활용하여 UI를 빠르게 구축하세요.",
  },
  {
    title: "상태 관리 설정",
    description: "Zustand를 사용하여 전역 상태를 관리하세요.",
  },
  {
    title: "API 통합",
    description: "백엔드 API와 연결하고 데이터를 가져오세요.",
  },
  {
    title: "배포하기",
    description: "Vercel에 배포하여 프로젝트를 공개하세요.",
  },
]

// 기술 스택
const techStack = [
  { name: "Next.js", version: "15.0" },
  { name: "React", version: "19.0" },
  { name: "TailwindCSS", version: "4.0" },
  { name: "TypeScript", version: "5.0" },
  { name: "Zustand", version: "5.0" },
  { name: "React Hook Form", version: "7.0" },
]
