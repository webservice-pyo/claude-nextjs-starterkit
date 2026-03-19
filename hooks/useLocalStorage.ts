"use client"

import { useEffect, useState } from "react"

/**
 * localStorage를 사용하는 상태 관리 훅
 * @param key - localStorage 키
 * @param initialValue - 초기값
 * @returns [값, 설정 함수]
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isLoaded, setIsLoaded] = useState(false)

  // localStorage에서 값 읽기
  const readValue = () => {
    if (typeof window === "undefined") return

    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item))
      }
    } catch (error) {
      console.error(`localStorage에서 '${key}' 읽기 실패:`, error)
    }
    setIsLoaded(true)
  }

  // 초기 로드
  useEffect(() => {
    readValue()
  }, [])

  // 값 저장
  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`localStorage에 '${key}' 저장 실패:`, error)
    }
  }

  return [storedValue, setValue]
}
