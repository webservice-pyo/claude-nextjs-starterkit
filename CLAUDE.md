# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 15 + React 19 기반의 프로덕션 레디 스타터킷입니다. 최신 웹 애플리케이션 개발에 필요한 모든 기본 설정과 컴포넌트가 준비되어 있습니다.

## 개발 명령어

```bash
npm run dev       # 개발 서버 실행 (http://localhost:3000)
npm run build     # 프로덕션 빌드
npm run start     # 빌드된 애플리케이션 실행
npm run lint      # 전체 코드베이스 ESLint 검사
npm run lint -- --fix  # ESLint 자동 수정
```

## 프로젝트 구조

```
.
├── app/                      # Next.js App Router (서버 기본)
│   ├── layout.tsx           # 루트 레이아웃 (ThemeProvider 설정)
│   ├── page.tsx             # 홈페이지
│   ├── globals.css          # 전역 스타일 (Tailwind 지시문)
│   ├── error.tsx            # 에러 바운더리
│   ├── not-found.tsx        # 404 페이지
│   ├── loading.tsx          # 로딩 상태
│   ├── (auth)/login/        # 그룹 라우트 (보호된 경로)
│   └── dashboard/           # 대시보드 섹션
│       ├── layout.tsx       # 대시보드 레이아웃 (헤더, 사이드바)
│       └── page.tsx         # 대시보드 페이지
├── components/              # 재사용 가능한 컴포넌트
│   ├── ui/                  # shadcn/ui 기반 기본 UI 컴포넌트
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   └── ...              # 기타 UI 컴포넌트
│   ├── layout/              # 레이아웃 컴포넌트
│   │   ├── Header.tsx       # 전역 헤더
│   │   ├── Sidebar.tsx      # 대시보드 사이드바
│   │   └── Footer.tsx       # 전역 푸터
│   └── common/              # 공통 컴포넌트
│       ├── Logo.tsx
│       └── ThemeToggle.tsx  # 다크모드 토글
├── lib/                     # 유틸리티 함수
│   └── utils.ts             # cn() 함수 (Tailwind 클래스 병합)
├── next.config.ts           # Next.js 설정
├── tsconfig.json            # TypeScript 설정
├── tailwind.config.ts       # TailwindCSS 설정 (필요시)
├── postcss.config.js        # PostCSS 설정
└── package.json             # 프로젝트 의존성

```

## 아키텍처 및 핵심 개념

### App Router 구조
- **서버 컴포넌트 기본**: 모든 컴포넌트는 기본적으로 서버 컴포넌트입니다.
- **클라이언트 컴포넌트**: `"use client"` 지시문으로 마크합니다 (상호작용이 필요한 경우).
- **레이아웃 및 페이지**:
  - `layout.tsx`: 해당 경로 이하의 모든 페이지를 감싸는 레이아웃
  - `page.tsx`: 실제 페이지 콘텐츠
  - `error.tsx`: 에러 바운더리
  - `not-found.tsx`: 404 처리
  - `loading.tsx`: 로딩 UI (Suspense와 함께)

### 상태 관리
- **Zustand**: 전역 상태 관리를 위해 사용합니다.
- 간단한 스토어를 `lib/stores/` 디렉토리에 작성합니다.
- 복잡한 상태는 여러 작은 스토어로 분리합니다.

### 폼 처리
- **React Hook Form**: 폼 상태 관리
- **Zod**: 런타임 스키마 검증
- 유효성 검사 스키마는 폼 컴포넌트와 함께 정의합니다.

### UI 컴포넌트
- **shadcn/ui**: Radix UI 기반의 스타일된 컴포넌트
- `components/ui/` 내의 컴포넌트는 shadcn/ui에서 복사한 저수준 기본 요소입니다.
- `components/layout/` 및 `components/common/`에서 비즈니스 로직이 포함된 상위 컴포넌트를 만듭니다.

### 스타일링
- **TailwindCSS v4**: 설정 파일 없이 작동합니다.
- **클래스 병합**: `lib/utils.ts`의 `cn()` 함수를 사용하여 조건부 클래스를 안전하게 병합합니다.
- 다크모드: `next-themes`로 관리되며, `<html>` 태그에 `class="dark"`가 자동으로 추가됩니다.

### 라우팅 및 네비게이션
- **next/link**: 클라이언트 측 네비게이션
- **동적 라우트**: `[id]` 또는 `[[...slug]]` 패턴 사용
- **그룹 라우트**: `(auth)` 같은 괄호는 URL에 포함되지 않습니다.

## 코딩 규칙

### 파일 네이밍
- **컴포넌트**: PascalCase (`Header.tsx`, `Button.tsx`)
- **유틸리티/훅**: camelCase (`utils.ts`, `useTheme.ts`)
- **페이지/레이아웃**: 소문자 또는 camelCase (`page.tsx`, `layout.tsx`, `error.tsx`)

### 타입 안정성
- TypeScript는 **strict 모드**입니다.
- **`any` 타입 금지**: 항상 명확한 타입을 사용합니다.
- Props 타입은 인라인으로 정의하거나 별도의 `types.ts` 파일에 정의합니다.

### 컴포넌트 작성 패턴

**서버 컴포넌트 (기본)**:
```typescript
// components/MyComponent.tsx
export function MyComponent() {
  // 서버에서만 실행 - DB 접근, 비밀 사용 가능
  return <div>...</div>
}
```

**클라이언트 컴포넌트**:
```typescript
"use client"

import { useState } from "react"

export function MyComponent() {
  // 클라이언트에서만 실행 - 훅 사용, 이벤트 리스너 등
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

### 이미지 최적화
- `next/image`의 `Image` 컴포넌트를 사용합니다.
- `next.config.ts`에 원격 패턴이 설정되어 있습니다 (Vercel, GitHub).
- 새 도메인 추가 시 `next.config.ts`를 수정합니다.

### 폰트
- Google Fonts (`next/font/google`)에서 `Geist` 및 `Geist Mono` 사용
- 루트 레이아웃(`app/layout.tsx`)에서 폰트 변수 설정됨

## 기술 스택

| 영역 | 기술 | 버전 |
|-----|------|------|
| **프레임워크** | Next.js | 16.2.0 |
| **React** | React | 19.2.4 |
| **타입** | TypeScript | ^5 |
| **스타일** | TailwindCSS | ^4 |
| **UI 컴포넌트** | shadcn/ui, Radix UI | 최신 |
| **상태관리** | Zustand | ^5.0.12 |
| **폼** | React Hook Form | ^7.71.2 |
| **검증** | Zod | ^4.3.6 |
| **테마** | next-themes | ^0.4.6 |
| **아이콘** | lucide-react | ^0.577.0 |
| **린팅** | ESLint | ^9 |

## 주의사항

### Next.js 15의 주요 변경사항
- `node_modules/next/dist/docs/`의 가이드를 참고하세요.
- 레거시 API는 더 이상 사용할 수 없을 수 있습니다.
- 모든 컴포넌트는 기본적으로 서버 컴포넌트입니다.

### 흔한 실수
1. **클라이언트 컴포넌트에서 서버 동작 사용**: `"use client"` 컴포넌트 내에서는 DB 접근, 환경변수 등을 사용할 수 없습니다.
2. **과도한 `"use client"` 사용**: 필요한 곳에만 사용하세요. 가능한 한 서버 컴포넌트 사용.
3. **Tailwind 클래스 동적 생성**: 절대 동적으로 클래스를 생성하지 마세요. `cn()` 함수로 미리 정의된 클래스 조합.

## 개발 팁

- 핫 리로드는 자동으로 작동합니다.
- TypeScript 에러는 개발 서버에서 즉시 표시됩니다.
- ESLint는 저장할 때 자동으로 실행됩니다 (IDE 설정).
- 새 페이지/컴포넌트를 추가할 때마다 TypeScript 타입을 정의하세요.
