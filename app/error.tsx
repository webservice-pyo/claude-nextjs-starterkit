"use client"

import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">오류 발생</h1>
        <p className="text-muted-foreground">{error.message || "알 수 없는 오류가 발생했습니다."}</p>
        <Button onClick={() => reset()}>다시 시도</Button>
      </div>
    </div>
  )
}
