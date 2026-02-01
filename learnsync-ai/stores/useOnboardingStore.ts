import { create } from 'zustand'

interface QuizQuestion {
    id: string
    type: 'multiple_choice' | 'short_answer'
    question: string
    options?: string[]
    correctAnswer?: string
}

interface QuizAnswer {
    questionId: string
    answer: string
    isCorrect?: boolean
}

interface OnboardingState {
    // State
    goal: string
    skillLevel: 'beginner' | 'intermediate' | 'advanced' | ''
    quizQuestions: QuizQuestion[]
    quizAnswers: QuizAnswer[]
    currentStep: number // 1: goal, 2: skill level, 3: quiz (if needed)
    isGeneratingQuiz: boolean
    isGeneratingRoadmap: boolean

    // Actions
    setGoal: (goal: string) => void
    setSkillLevel: (level: 'beginner' | 'intermediate' | 'advanced') => void
    setQuizQuestions: (questions: QuizQuestion[]) => void
    addQuizAnswer: (answer: QuizAnswer) => void
    nextStep: () => void
    previousStep: () => void
    setIsGeneratingQuiz: (loading: boolean) => void
    setIsGeneratingRoadmap: (loading: boolean) => void
    resetOnboarding: () => void
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
    // Initial state
    goal: '',
    skillLevel: '',
    quizQuestions: [],
    quizAnswers: [],
    currentStep: 1,
    isGeneratingQuiz: false,
    isGeneratingRoadmap: false,

    // Actions
    setGoal: (goal) => set({ goal }),

    setSkillLevel: (level) => set({ skillLevel: level }),

    setQuizQuestions: (questions) => set({ quizQuestions: questions }),

    addQuizAnswer: (answer) =>
        set((state) => ({
            quizAnswers: [...state.quizAnswers, answer],
        })),

    nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

    previousStep: () =>
        set((state) => ({
            currentStep: Math.max(1, state.currentStep - 1),
        })),

    setIsGeneratingQuiz: (loading) => set({ isGeneratingQuiz: loading }),

    setIsGeneratingRoadmap: (loading) => set({ isGeneratingRoadmap: loading }),

    resetOnboarding: () =>
        set({
            goal: '',
            skillLevel: '',
            quizQuestions: [],
            quizAnswers: [],
            currentStep: 1,
            isGeneratingQuiz: false,
            isGeneratingRoadmap: false,
        }),
}))
