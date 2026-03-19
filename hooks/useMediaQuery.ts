"use client"

import { useEffect, useState } from "react"

/**
 * 반응형 디자인을 위한 미디어 쿼리 훅
 * @param query - CSS 미디어 쿼리 문자열
 * @returns 쿼리 일치 여부
 */
export function useMediaQuery(query: string): boolean {
  const [value, setValue] = useState(false)

  useEffect(() => {
    // 클라이언트 사이드에서만 실행
    if (typeof window === "undefined") return

    const mediaQueryList = window.matchMedia(query)
    const listener = (e: MediaQueryListEvent) => setValue(e.matches)

    // 초기값 설정
    setValue(mediaQueryList.matches)

    // 리스너 등록
    mediaQueryList.addEventListener("change", listener)

    return () => {
      mediaQueryList.removeEventListener("change", listener)
    }
  }, [query])

  return value
}

// 일반적인 미디어 쿼리 헬퍼
export function useIsMobile() {
  return useMediaQuery("(max-width: 768px)")
}

export function useIsTablet() {
  return useMediaQuery("(min-width: 768px) and (max-width: 1024px)")
}

export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)")
}
