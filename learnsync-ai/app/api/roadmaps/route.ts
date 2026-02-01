import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateText, parseAIJSON, buildPrompt } from '@/lib/huggingface'
import { z } from 'zod'

// Request validation schema
const requestSchema = z.object({
    goal: z.string().min(10).max(200),
    skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
    quizResults: z.array(z.object({
        questionId: z.string(),
        answer: z.string(),
        isCorrect: z.boolean().optional(),
    })).nullable(),
})

// Roadmap module schema
const stepSchema = z.object({
    title: z.string(),
    type: z.enum(['lesson', 'flashcard', 'qa', 'project']),
    description: z.string(),
    estimated_minutes: z.number(),
})

const moduleSchema = z.object({
    title: z.string(),
    description: z.string(),
    steps: z.array(stepSchema).min(3).max(6),
})

const roadmapSchema = z.object({
    modules: z.array(moduleSchema).min(4).max(8),
})

// Fallback roadmap template
function generateFallbackRoadmap(goal: string, skillLevel: string) {
    const keyword = goal.toLowerCase()
    let topic = 'Technology'

    if (keyword.includes('web')) topic = 'Web Development'
    else if (keyword.includes('python') || keyword.includes('programming')) topic = 'Programming'
    else if (keyword.includes('data')) topic = 'Data Science'
    else if (keyword.includes('ai') || keyword.includes('machine learning')) topic = 'AI/ML'

    return {
        modules: [
            {
                title: `${topic} Fundamentals`,
                description: 'Build a strong foundation with core concepts',
                steps: [
                    {
                        title: 'Introduction & Overview',
                        type: 'lesson' as const,
                        description: 'Learn the basics and key terminology',
                        estimated_minutes: 20,
                    },
                    {
                        title: 'Core Concepts Review',
                        type: 'flashcard' as const,
                        description: 'Memorize essential concepts',
                        estimated_minutes: 15,
                    },
                    {
                        title: 'Q&A: Fundamentals',
                        type: 'qa' as const,
                        description: 'Ask questions about the basics',
                        estimated_minutes: 10,
                    },
                ],
            },
            {
                title: 'Practical Application',
                description: 'Apply what you learned through hands-on practice',
                steps: [
                    {
                        title: 'Getting Started Guide',
                        type: 'lesson' as const,
                        description: 'Step-by-step practical tutorial',
                        estimated_minutes: 30,
                    },
                    {
                        title: 'Key Techniques',
                        type: 'flashcard' as const,
                        description: 'Practice important techniques',
                        estimated_minutes: 15,
                    },
                    {
                        title: 'First Mini Project',
                        type: 'project' as const,
                        description: 'Build something small to practice',
                        estimated_minutes: 60,
                    },
                ],
            },
            {
                title: 'Intermediate Skills',
                description: 'Level up with more advanced topics',
                steps: [
                    {
                        title: 'Advanced Concepts',
                        type: 'lesson' as const,
                        description: 'Dive deeper into the subject',
                        estimated_minutes: 25,
                    },
                    {
                        title: 'Pattern Recognition',
                        type: 'flashcard' as const,
                        description: 'Learn common patterns and best practices',
                        estimated_minutes: 20,
                    },
                    {
                        title: 'Q&A: Advanced Topics',
                        type: 'qa' as const,
                        description: 'Clarify complex concepts',
                        estimated_minutes: 15,
                    },
                ],
            },
            {
                title: 'Capstone Project',
                description: 'Demonstrate your skills with a complete project',
                steps: [
                    {
                        title: 'Project Planning',
                        type: 'lesson' as const,
                        description: 'Learn how to plan and structure your project',
                        estimated_minutes: 20,
                    },
                    {
                        title: 'Final Project',
                        type: 'project' as const,
                        description: `Build a complete ${topic.toLowerCase()} project`,
                        estimated_minutes: 120,
                    },
                    {
                        title: 'Next Steps',
                        type: 'qa' as const,
                        description: 'Plan your continued learning journey',
                        estimated_minutes: 10,
                    },
                ],
            },
        ],
    }
}

export async function POST(request: NextRequest) {
    try {
        // Verify authentication
        const supabase = await createClient()
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized', code: 'AUTH_REQUIRED' }, { status: 401 })
        }

        // Check roadmap limit (max 3 active)
        const { count } = await supabase
            .from('roadmaps')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id)
            .eq('status', 'active')

        if (count && count >= 3) {
            return NextResponse.json(
                { error: 'Maximum 3 active roadmaps allowed', code: 'ROADMAP_LIMIT' },
                { status: 400 }
            )
        }

        // Parse and validate request
        const body = await request.json()
        const validation = requestSchema.safeParse(body)

        if (!validation.success) {
            return NextResponse.json(
                { error: 'Invalid request', code: 'VALIDATION_ERROR', details: validation.error },
                { status: 400 }
            )
        }

        const { goal, skillLevel, quizResults } = validation.data

        // Build AI prompt
        const systemPrompt = `You are an expert curriculum designer. Create a personalized learning roadmap.

CRITICAL INSTRUCTIONS:
1. Output ONLY valid JSON - no markdown, no explanations
2. Generate 4-8 modules, each with 3-6 steps
3. Each step must have type: "lesson", "flashcard", "qa", or "project"
4. Alternate step types for variety (don't put same type consecutively)
5. Include at least 2 projects in the roadmap
6. Estimated minutes should be realistic (lessons: 15-30, flashcards: 10-20, qa: 10-15, projects: 45-120)

Use this EXACT JSON structure:
{
  "modules": [
    {
      "title": "Module Title",
      "description": "What this module covers",
      "steps": [
        {
          "title": "Step Title",
          "type": "lesson",
          "description": "What you'll learn",
          "estimated_minutes": 20
        }
      ]
    }
  ]
}`

        const userContent: Record<string, string> = {
            goal,
            skill_level: skillLevel,
        }

        if (quizResults && quizResults.length > 0) {
            userContent.quiz_results = JSON.stringify(quizResults)
        }

        const prompt = buildPrompt(systemPrompt, userContent)

        let modules
        let usedFallback = false

        try {
            // Call Hugging Face API
            const response = await generateText(prompt, { max_new_tokens: 2048 })

            // Parse and validate JSON
            const parsed = parseAIJSON<typeof roadmapSchema._type>(response)
            const validated = roadmapSchema.parse(parsed)
            modules = validated.modules
        } catch (aiError) {
            console.error('AI roadmap generation failed, using fallback:', aiError)
            const fallback = generateFallbackRoadmap(goal, skillLevel)
            modules = fallback.modules
            usedFallback = true
        }

        // Save roadmap to database
        const { data: roadmap, error: dbError } = await supabase
            .from('roadmaps')
            .insert({
                user_id: user.id,
                goal,
                skill_level: skillLevel,
                quiz_results: quizResults,
                modules,
                status: 'active',
            })
            .select()
            .single()

        if (dbError) {
            console.error('Database error:', dbError)
            return NextResponse.json(
                { error: 'Failed to save roadmap', code: 'DB_ERROR' },
                { status: 500 }
            )
        }

        // Update user profile: onboarding complete
        await supabase
            .from('profiles')
            .update({ onboarding_complete: true })
            .eq('id', user.id)

        return NextResponse.json({ roadmap, fallback: usedFallback })
    } catch (error) {
        console.error('Roadmap creation error:', error)
        return NextResponse.json(
            { error: 'Failed to create roadmap', code: 'INTERNAL_ERROR' },
            { status: 500 }
        )
    }
}
