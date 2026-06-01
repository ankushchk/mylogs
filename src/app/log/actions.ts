'use server'

import { createServerClient } from '@/lib/supabase/server'
import { extractLogData } from '@/lib/ai'

export async function processLogAction(text: string) {
  if (!text || text.trim() === '') {
    return { success: false, error: 'Log text is empty' }
  }

  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    // 1. Extract data using Gemini
    const parsedDataArray = await extractLogData(text)

    // Ensure it's an array
    const logsToInsert = Array.isArray(parsedDataArray) ? parsedDataArray : [parsedDataArray]
    const validLogs = logsToInsert.filter((log: any) => log.type !== 'unknown')

    if (validLogs.length === 0) {
      return { success: false, error: 'Could not classify log as food or workout. Please try again.' }
    }

    const insertData = validLogs.map((log: any) => ({
      user_id: user.id,
      type: log.type?.toLowerCase(),
      raw_text: text,
      parsed_data: log
    }))

    // 2. Save to Supabase
    const { error: dbError } = await supabase
      .from('logs')
      .insert(insertData)

    if (dbError) {
      console.error('Supabase Error:', dbError)
      return { success: false, error: `Database Error: ${dbError.message || dbError.details || 'Unknown DB error'}` }
    }

    return { success: true, data: validLogs }

  } catch (error: any) {
    console.error('Process Log Error:', error)
    return { success: false, error: error.message || 'An error occurred' }
  }
}
