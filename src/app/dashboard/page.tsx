import { createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getDailyFitness, DailyFitness } from '@/lib/google-fitness'
import { RoutinePagination } from '@/components/RoutinePagination'
import { forceReauth } from '@/app/login/actions'
import FitnessChart from './Chart'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { days?: string }
}) {
  const supabase = createServerClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const token = cookies().get('google_access_token')?.value
  const days = searchParams.days ? parseInt(searchParams.days) : 7

  if (!token) {
    return (
      <div className="min-h-screen bg-black text-white font-mono p-8 flex flex-col items-start gap-4">
        <header className="mb-12">
          <h1 className="text-2xl font-bold tracking-widest lowercase" style={{ fontVariant: 'small-caps' }}>
            fitness dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-2">welcome back, {user.email}</p>
        </header>
        <p className="text-red-400">google access token expired. please log in again.</p>
        <form action={forceReauth}>
          <button type="submit" className="border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
            re-authenticate
          </button>
        </form>
      </div>
    )
  }

  let fitnessData: DailyFitness[] = []
  try {
    fitnessData = await getDailyFitness(token, days)
  } catch (err: any) {
    console.error(err)
    return (
      <div className="min-h-screen bg-black text-white font-mono p-8 flex flex-col items-start gap-4">
        <header className="mb-12">
          <h1 className="text-2xl font-bold tracking-widest lowercase" style={{ fontVariant: 'small-caps' }}>
            fitness dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-2">welcome back, {user.email}</p>
        </header>
        <p className="text-red-400">failed to fetch fitness data. you may need to re-authenticate.</p>
        <div className="bg-red-900/30 p-4 border border-red-500 rounded text-red-200 text-xs w-full max-w-2xl overflow-auto whitespace-pre-wrap">
          {err?.message || 'Unknown error occurred'}
        </div>
        <form action={forceReauth}>
          <button type="submit" className="border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
            re-authenticate
          </button>
        </form>
      </div>
    )
  }

  // Calculate averages/totals
  const totalSteps = fitnessData.reduce((acc, curr) => acc + curr.steps, 0)
  const avgSteps = Math.round(totalSteps / (fitnessData.length || 1))
  
  const totalCal = fitnessData.reduce((acc, curr) => acc + curr.calories, 0)
  const avgCal = Math.round(totalCal / (fitnessData.length || 1))
  
  const totalDistance = fitnessData.reduce((acc, curr) => acc + curr.distanceKm, 0).toFixed(2)
  
  const totalActiveMins = fitnessData.reduce((acc, curr) => acc + curr.activeMinutes, 0)
  const avgActiveMins = Math.round(totalActiveMins / (fitnessData.length || 1))

  let recentWorkouts: any[] = []
  let recentFood: any[] = []
  let allLogs: any[] = []
  let latestLogDate: Date | null = null
  try {
    const { data: logs, error: logsError } = await supabase
      .from('logs')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)

    if (!logsError && logs && logs.length > 0) {
      allLogs = logs
      latestLogDate = new Date(logs[0].created_at)
      recentWorkouts = logs.filter(l => l.type === 'workout').map(l => l.parsed_data?.workout_data).filter(Boolean)
      recentFood = logs.filter(l => l.type === 'food').map(l => l.parsed_data?.food_data).filter(Boolean)
    }
  } catch(e) {
    console.error('Failed to fetch recent logs', e)
  }

  let aiSummary: any = null
  try {
    // Fetch latest AI summary
    const { data: latestSummary } = await supabase
      .from('ai_summaries')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    let shouldGenerateNew = true
    
    if (latestSummary) {
      const summaryDate = new Date(latestSummary.created_at)
      // If we have no logs, or the summary is newer than the latest log, we don't need a new one
      if (!latestLogDate || summaryDate > latestLogDate) {
        shouldGenerateNew = false
        aiSummary = latestSummary.summary_json
      }
    }

    if (shouldGenerateNew) {
      const { generateFitnessSummary } = await import('@/lib/ai')
      aiSummary = await generateFitnessSummary(days, avgSteps, avgCal, avgActiveMins, recentWorkouts, recentFood)
      
      // Cache it
      if (aiSummary) {
        await supabase.from('ai_summaries').insert({
          user_id: user.id,
          summary_json: aiSummary
        })
      }
    }
  } catch (e) {
    console.error('Failed to handle summary', e)
    aiSummary = { critique: 'ai summary temporarily unavailable.', recommended_day_number: 1 }
  }

  return (
    <div className="min-h-screen bg-black text-white font-mono p-8 max-w-5xl mx-auto">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-widest lowercase" style={{ fontVariant: 'small-caps' }}>
            fitness dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-2">welcome back, {user.email}</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex gap-2">
            <a href="?days=7" className={`px-3 py-1 text-sm border ${days === 7 ? 'bg-white text-black border-white' : 'border-gray-800 text-gray-400 hover:text-white hover:border-gray-400'}`}>7d</a>
            <a href="?days=30" className={`px-3 py-1 text-sm border ${days === 30 ? 'bg-white text-black border-white' : 'border-gray-800 text-gray-400 hover:text-white hover:border-gray-400'}`}>30d</a>
            <a href="?days=90" className={`px-3 py-1 text-sm border ${days === 90 ? 'bg-white text-black border-white' : 'border-gray-800 text-gray-400 hover:text-white hover:border-gray-400'}`}>90d</a>
          </div>
          <a href="/log" className="bg-white text-black px-4 py-1 text-sm font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
            <span>+</span> LOG
          </a>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="border border-gray-800 p-6 rounded-lg bg-[#0a0a0a]">
          <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Avg Steps</h3>
          <p className="text-3xl font-bold">{avgSteps.toLocaleString()}</p>
        </div>
        <div className="border border-gray-800 p-6 rounded-lg bg-[#0a0a0a]">
          <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Avg Calories</h3>
          <p className="text-3xl font-bold text-[#ffaa00]">{avgCal.toLocaleString()} <span className="text-sm font-normal text-gray-500">kcal</span></p>
        </div>
        <div className="border border-gray-800 p-6 rounded-lg bg-[#0a0a0a]">
          <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Avg Active Time</h3>
          <p className="text-3xl font-bold text-[#00ff88]">{avgActiveMins} <span className="text-sm font-normal text-gray-500">min</span></p>
        </div>
      </div>

      <section className="border border-gray-800 p-6 rounded-lg bg-[#0a0a0a]">
        <h2 className="text-lg mb-6 tracking-wide uppercase text-gray-300">activity overview - last {days} days</h2>
        <FitnessChart data={fitnessData} />
      </section>

      <section className="mt-6 border border-gray-800 p-6 rounded-lg bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ffaa00] via-[#00ccff] to-[#00ff88]"></div>
        <h2 className="text-sm mb-4 tracking-wide uppercase text-gray-400 flex items-center gap-2">
          <span className="text-[#00ccff]">✦</span> aesthetic coach insight
        </h2>
        
        <p className="text-gray-300 leading-relaxed text-sm mb-8">
          {aiSummary?.critique}
        </p>

        {aiSummary?.recommended_day_number ? (
          <RoutinePagination recommendedDayNumber={aiSummary.recommended_day_number} />
        ) : (
          <RoutinePagination recommendedDayNumber={1} />
        )}
      </section>

      {/* Activity Feed Section */}
      <section className="mt-12">
        <h2 className="text-sm tracking-wide uppercase text-gray-500 mb-6 border-b border-gray-800 pb-2">activity feed</h2>
        <div className="space-y-4">
          {allLogs.length === 0 ? (
            <p className="text-gray-600 text-sm italic">no recent activity logged.</p>
          ) : (
            allLogs.map((log, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-gray-800 p-4 rounded flex items-start gap-4">
                <div className="text-2xl mt-1">
                  {log.type === 'food' ? '🍔' : log.type === 'workout' ? '🏋️' : '📝'}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-200 capitalize">{log.parsed_data?.summary || log.type}</h4>
                    <span className="text-xs text-gray-600">
                      {new Date(log.created_at).toLocaleDateString()} {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2 italic">"{log.raw_text}"</p>
                  
                  {log.type === 'food' && log.parsed_data?.food_data && (
                    <div className="flex gap-4 text-xs font-mono text-gray-500">
                      <span className="text-[#ffaa00]">{log.parsed_data.food_data.calories} kcal</span>
                      <span>P: {log.parsed_data.food_data.protein}g</span>
                      <span>C: {log.parsed_data.food_data.carbs}g</span>
                      <span>F: {log.parsed_data.food_data.fat}g</span>
                    </div>
                  )}

                  {log.type === 'workout' && log.parsed_data?.workout_data?.exercises && (
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-500">
                      {log.parsed_data.workout_data.exercises.map((ex: any, i: number) => (
                        <span key={i} className="bg-gray-900 px-2 py-1 rounded border border-gray-800">
                          {ex.name} ({ex.sets}x{ex.reps}) {ex.weight ? `@ ${ex.weight}` : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
