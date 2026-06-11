import { Rosette } from '@/components/Brand'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-900">
      <div className="flex flex-col items-center gap-5">
        <div className="animate-pulse2">
          <Rosette size={64} />
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-accent-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
