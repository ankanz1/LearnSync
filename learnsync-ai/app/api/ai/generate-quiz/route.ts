import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateText, parseAIJSON, buildPrompt } from '@/lib/huggingface'
import { z } from 'zod'

// Request validation schema
const requestSchema = z.object({
    goal: z.string().min(10).max(200),
    skillLevel: z.enum(['intermediate', 'advanced']),
})

// Quiz question schema
const quizQuestionSchema = z.object({
    id: z.string(),
    type: z.enum(['multiple_choice', 'short_answer']),
    question: z.string(),
    options: z.array(z.string()).optional(),
    correctAnswer: z.string().optional(),
})

const quizSchema = z.array(quizQuestionSchema).min(8).max(12)

// Fallback quizzes for different skill levels
const FALLBACK_QUIZZES = {
    intermediate: [
        {
            id: '1',
            type: 'multiple_choice' as const,
            question: 'What is your primary motivation for learning this skill?',
            options: ['Career advancement', 'Personal project', 'Academic requirement', 'Curiosity'],
        },
        {
            id: '2',
            type: 'multiple_choice' as const,
            question: 'How much time can you dedicate to learning per week?',
            options: ['1-3 hours', '4-7 hours', '8-15 hours', '15+ hours'],
        },
        {
            id: '3',
            type: 'short_answer' as const,
            question: 'What specific outcome do you want to achieve?',
        },
        {
            id: '4',
            type: 'multiple_choice' as const,
            question: 'Do you have experience with related technologies?',
            options: ['No experience', 'Some basics', 'Moderate experience', 'Extensive experience'],
        },
        {
            id: '5',
            type: 'multiple_choice' as const,
            question: 'What is your preferred learning style?',
            options: ['Hands-on projects', 'Reading documentation', 'Video tutorials', 'Interactive exercises'],
        },
        {
            id: '6',
            type: 'short_answer' as const,
            question: 'What challenges do you anticipate in your learning journey?',
        },
        {
            id: '7',
            type: 'multiple_choice' as const,
            question: 'Have you tried learning this before?',
            options: ['Never', 'Started but stopped', 'Multiple attempts', 'Currently learning'],
        },
        {
            id: '8',
            type: 'multiple_choice' as const,
            question: 'What would success look like for you?',
            options: ['Build a project', 'Get certified', 'Change careers', 'Understand fundamentals'],
        },
    ],
    advanced: [
        {
            id: '1',
            type: 'short_answer' as const,
            question: 'Describe your current level of expertise in this domain.',
        },
        {
            id: '2',
            type: 'multiple_choice' as const,
            question: 'What advanced topics are you most interested in?',
            options: ['Architecture & Design', 'Performance Optimization', 'Advanced Patterns', 'System Design'],
        },
        {
            id: '3',
            type: 'short_answer' as const,
            question: 'What specific gap in your knowledge do you want to fill?',
        },
        {
            id: '4',
            type: 'multiple_choice' as const,
            question: 'How do you plan to apply this knowledge?',
            options: ['Production systems', 'Side projects', 'Teaching others', 'Research'],
        },
        {
            id: '5',
            type: 'short_answer' as const,
            question: 'What is the most complex project you\'ve built in this area?',
        },
        {
            id: '6',
            type: 'multiple_choice' as const,
            question: 'What is your biggest challenge currently?',
            options: ['Scaling', 'Best practices', 'New paradigms', 'Staying updated'],
        },
        {
            id: '7',
            type: 'multiple_choice' as const,
            question: 'How long have you been working in this field?',
            options: ['1-2 years', '3-5 years', '5-10 years', '10+ years'],
        },
        {
            id: '8',
            type: 'short_answer' as const,
            question: 'What would make this learning experience valuable for you?',
        },
    ],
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

        // Parse and validate request body
        const body = await request.json()
        const validation = requestSchema.safeParse(body)

        if (!validation.success) {
            return NextResponse.json(
                { error: 'Invalid request', code: 'VALIDATION_ERROR', details: validation.error },
                { status: 400 }
            )
        }

        const { goal, skillLevel } = validation.data

        // Build AI prompt
        const systemPrompt = `You are an expert education specialist. Generate a knowledge assessment quiz to evaluate the user's current understanding.

CRITICAL INSTRUCTIONS:
1. Output ONLY valid JSON - no markdown, no explanations
2. Generate 8-12 questions appropriate for ${skillLevel} level
3. Mix of multiple_choice (4 options each) and short_answer questions
4. Questions should assess practical knowledge related to their goal
5. Use this EXACT JSON structure:

[
  {
    "id": "1",
    "type": "multiple_choice",
    "question": "Your question here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A"
  },
  {
    "id": "2",
    "type": "short_answer",
    "question": "Your open-ended question here?"
  }
]`

        const prompt = buildPrompt(systemPrompt, {
            goal,
            skill_level: skillLevel,
        })

        try {
            // Call Hugging Face API
            const response = await generateText(prompt, { max_new_tokens: 1500 })

            // Parse JSON response
            const questions = parseAIJSON<typeof quizSchema._type>(response)

            // Validate structure
            const validatedQuestions = quizSchema.parse(questions)

            return NextResponse.json({ questions: validatedQuestions })
        } catch (aiError) {
            console.error('AI generation failed, using fallback:', aiError)

            // Return fallback quiz
            const fallbackQuiz = FALLBACK_QUIZZES[skillLevel]
            return NextResponse.json({ questions: fallbackQuiz, fallback: true })
        }
    } catch (error) {
        console.error('Quiz generation error:', error)
        return NextResponse.json(
            { error: 'Failed to generate quiz', code: 'INTERNAL_ERROR' },
            { status: 500 }
        )
    }
}
