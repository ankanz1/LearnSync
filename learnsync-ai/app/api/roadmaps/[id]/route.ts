import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const supabase = await createClient()
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized', code: 'AUTH_REQUIRED' }, { status: 401 })
        }

        const { id } = params

        // Fetch roadmap
        const { data: roadmap, error } = await supabase
            .from('roadmaps')
            .select('*')
            .eq('id', id)
            .eq('user_id', user.id)
            .single()

        if (error || !roadmap) {
            return NextResponse.json({ error: 'Roadmap not found', code: 'NOT_FOUND' }, { status: 404 })
        }

        // Fetch progress for all steps
        const { data: progress } = await supabase
            .from('step_progress')
            .select('*')
            .eq('roadmap_id', id)
            .eq('user_id', user.id)

        return NextResponse.json({ roadmap, progress: progress || [] })
    } catch (error) {
        console.error('Fetch roadmap error:', error)
        return NextResponse.json(
            { error: 'Failed to fetch roadmap', code: 'INTERNAL_ERROR' },
            { status: 500 }
        )
    }
}
