// 네비게이션 항목 타입
export interface NavItem {
  title: string
  href: string
  icon?: React.ReactNode
  description?: string
  badge?: string | number
  disabled?: boolean
}

// 사이드바 네비게이션 구조
export interface SidebarNav extends NavItem {
  items?: NavItem[]
}

// 메인 네비게이션 설정
export const mainNav: NavItem[] = [
  {
    title: "문서",
    href: "/docs",
  },
  {
    title: "컴포넌트",
    href: "/components",
  },
]

// 사이드바 네비게이션 설정
export const sidebarNav: SidebarNav[] = [
  {
    title: "시작하기",
    href: "/dashboard",
    items: [
      { title: "소개", href: "/dashboard" },
      { title: "설치", href: "/dashboard/install" },
    ],
  },
  {
    title: "컴포넌트",
    href: "/dashboard/components",
    items: [
      { title: "Button", href: "/dashboard/components/button" },
      { title: "Card", href: "/dashboard/components/card" },
      { title: "Form", href: "/dashboard/components/form" },
    ],
  },
]
