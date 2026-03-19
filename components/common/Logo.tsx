import { Zap } from "lucide-react"

export function Logo() {
  return (
    <div className="flex items-center space-x-2 font-bold text-lg">
      <Zap className="h-5 w-5" />
      <span>스타터킷</span>
    </div>
  )
}
