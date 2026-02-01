"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/stores/useOnboardingStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

export default function OnboardingPage() {
    const router = useRouter()
    const {
        goal,
        skillLevel,
        quizQuestions,
        quizAnswers,
        currentStep,
        isGeneratingQuiz,
        isGeneratingRoadmap,
        setGoal,
        setSkillLevel,
        setQuizQuestions,
        addQuizAnswer,
        nextStep,
        previousStep,
        setIsGeneratingQuiz,
        setIsGeneratingRoadmap,
    } = useOnboardingStore()

    // Step 1: Goal Input
    const renderGoalStep = () => (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-tag px-4 py-2 mb-6">
                    <span className="text-label text-accent">Step 1 of {skillLevel === 'beginner' ? '2' : '3'}</span>
                </div>
                <h1 className="text-title text-white mb-4">What do you want to learn?</h1>
                <p className="text-text-secondary text-lg">
                    Tell us your learning goal in plain English
                </p>
            </div>

            <Card className="bg-surface border-border-subtle p-8">
                <label htmlFor="goal" className="block text-sm font-medium text-text mb-3">
                    Your Learning Goal
                </label>
                <Textarea
                    id="goal"
                    placeholder="e.g., I want to build a full-stack web application with React and Node.js"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    maxLength={200}
                    rows={4}
                    className="bg-surface-alt border-border text-text mb-2"
                />
                <div className="flex justify-between items-center text-sm">
                    <span className="text-text-muted">Be specific about what you want to achieve</span>
                    <span className={`${goal.length > 180 ? 'text-amber' : 'text-text-muted'}`}>
                        {goal.length}/200
                    </span>
                </div>

                <Button
                    onClick={() => {
                        if (goal.length < 10) {
                            toast.error("Please provide more details about your goal")
                            return
                        }
                        nextStep()
                    }}
                    className="w-full mt-6 bg-accent hover:brightness-110"
                    disabled={goal.length < 10}
                >
                    Continue
                </Button>
            </Card>
        </div>
    )

    // Step 2: Skill Level Selection
    const renderSkillLevelStep = () => (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-tag px-4 py-2 mb-6">
                    <span className="text-label text-accent">Step 2 of {skillLevel === 'beginner' ? '2' : '3'}</span>
                </div>
                <h1 className="text-title text-white mb-4">What's your current level?</h1>
                <p className="text-text-secondary text-lg">
                    This helps us tailor the roadmap to your experience
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
                <Card
                    className={`p-6 cursor-pointer transition-all ${skillLevel === 'beginner'
                            ? 'bg-accent-dim border-accent'
                            : 'bg-surface border-border-subtle hover:border-border'
                        }`}
                    onClick={() => setSkillLevel('beginner')}
                >
                    <div className="text-4xl mb-4">🌱</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Beginner</h3>
                    <p className="text-text-secondary text-sm">
                        I'm new to this topic and starting from scratch
                    </p>
                </Card>

                <Card
                    className={`p-6 cursor-pointer transition-all ${skillLevel === 'intermediate'
                            ? 'bg-accent-dim border-accent'
                            : 'bg-surface border-border-subtle hover:border-border'
                        }`}
                    onClick={() => setSkillLevel('intermediate')}
                >
                    <div className="text-4xl mb-4">🚀</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Intermediate</h3>
                    <p className="text-text-secondary text-sm">
                        I have some basics and want to level up my skills
                    </p>
                </Card>

                <Card
                    className={`p-6 cursor-pointer transition-all ${skillLevel === 'advanced'
                            ? 'bg-accent-dim border-accent'
                            : 'bg-surface border-border-subtle hover:border-border'
                        }`}
                    onClick={() => setSkillLevel('advanced')}
                >
                    <div className="text-4xl mb-4">⚡</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Advanced</h3>
                    <p className="text-text-secondary text-sm">
                        I'm experienced and want to master advanced concepts
                    </p>
                </Card>
            </div>

            <div className="flex gap-4">
                <Button
                    onClick={previousStep}
                    variant="outline"
                    className="flex-1 bg-surface-alt border-border"
                >
                    Back
                </Button>
                <Button
                    onClick={async () => {
                        if (!skillLevel) {
                            toast.error("Please select your skill level")
                            return
                        }

                        if (skillLevel === 'beginner') {
                            // Skip quiz, go straight to roadmap generation
                            await handleGenerateRoadmap()
                        } else {
                            // Generate quiz for intermediate/advanced
                            await handleGenerateQuiz()
                        }
                    }}
                    className="flex-1 bg-accent hover:brightness-110"
                    disabled={!skillLevel || isGeneratingQuiz || isGeneratingRoadmap}
                >
                    {isGeneratingQuiz
                        ? "Generating quiz..."
                        : isGeneratingRoadmap
                            ? "Building roadmap..."
                            : "Continue"}
                </Button>
            </div>
        </div>
    )

    // Step 3: Quiz (for intermediate/advanced only)
    const renderQuizStep = () => (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-tag px-4 py-2 mb-6">
                    <span className="text-label text-accent">Step 3 of 3</span>
                </div>
                <h1 className="text-title text-white mb-4">Quick Knowledge Check</h1>
                <p className="text-text-secondary text-lg">
                    Answer a few questions so we can personalize your roadmap
                </p>
            </div>

            <div className="space-y-6">
                {quizQuestions.map((question, index) => (
                    <Card key={question.id} className="bg-surface border-border-subtle p-6">
                        <div className="mb-4">
                            <span className="text-accent text-sm font-semibold">Question {index + 1}</span>
                            <h3 className="text-white mt-2">{question.question}</h3>
                        </div>

                        {question.type === 'multiple_choice' && question.options ? (
                            <div className="space-y-2">
                                {question.options.map((option, optIndex) => {
                                    const existingAnswer = quizAnswers.find(a => a.questionId === question.id)
                                    const isSelected = existingAnswer?.answer === option

                                    return (
                                        <button
                                            key={optIndex}
                                            onClick={() => {
                                                // Remove existing answer for this question
                                                const filtered = quizAnswers.filter(a => a.questionId !== question.id)
                                                useOnboardingStore.setState({ quizAnswers: filtered })
                                                // Add new answer
                                                addQuizAnswer({
                                                    questionId: question.id,
                                                    answer: option,
                                                    isCorrect: option === question.correctAnswer,
                                                })
                                            }}
                                            className={`w-full text-left p-4 rounded-button border transition-all ${isSelected
                                                    ? 'bg-accent-dim border-accent text-white'
                                                    : 'bg-surface-alt border-border text-text-secondary hover:border-border'
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    )
                                })}
                            </div>
                        ) : (
                            <Textarea
                                placeholder="Type your answer here..."
                                onChange={(e) => {
                                    const filtered = quizAnswers.filter(a => a.questionId !== question.id)
                                    useOnboardingStore.setState({ quizAnswers: filtered })
                                    if (e.target.value.trim()) {
                                        addQuizAnswer({
                                            questionId: question.id,
                                            answer: e.target.value,
                                        })
                                    }
                                }}
                                value={quizAnswers.find(a => a.questionId === question.id)?.answer || ''}
                                rows={3}
                                className="bg-surface-alt border-border"
                            />
                        )}
                    </Card>
                ))}
            </div>

            <div className="flex gap-4 mt-8">
                <Button
                    onClick={previousStep}
                    variant="outline"
                    className="flex-1 bg-surface-alt border-border"
                >
                    Back
                </Button>
                <Button
                    onClick={handleGenerateRoadmap}
                    className="flex-1 bg-accent hover:brightness-110"
                    disabled={quizAnswers.length < quizQuestions.length || isGeneratingRoadmap}
                >
                    {isGeneratingRoadmap ? "Building your roadmap..." : "Generate Roadmap"}
                </Button>
            </div>
        </div>
    )

    // Handle quiz generation
    const handleGenerateQuiz = async () => {
        setIsGeneratingQuiz(true)
        try {
            const response = await fetch('/api/ai/generate-quiz', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ goal, skillLevel }),
            })

            if (!response.ok) {
                throw new Error('Failed to generate quiz')
            }

            const data = await response.json()
            setQuizQuestions(data.questions)

            if (data.fallback) {
                toast.info("Using standard assessment questions")
            }

            nextStep()
        } catch (error) {
            console.error(error)
            toast.error("Failed to generate quiz. Please try again.")
        } finally {
            setIsGeneratingQuiz(false)
        }
    }

    // Handle roadmap generation
    const handleGenerateRoadmap = async () => {
        setIsGeneratingRoadmap(true)
        try {
            const response = await fetch('/api/roadmaps', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    goal,
                    skillLevel,
                    quizResults: quizAnswers.length > 0 ? quizAnswers : null,
                }),
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to create roadmap')
            }

            const data = await response.json()

            if (data.fallback) {
                toast.info("Roadmap created with standard template")
            } else {
                toast.success("Your personalized roadmap is ready!")
            }

            // Redirect to the new roadmap
            router.push(`/roadmap/${data.roadmap.id}`)
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || "Failed to create roadmap. Please try again.")
        } finally {
            setIsGeneratingRoadmap(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            {currentStep === 1 && renderGoalStep()}
            {currentStep === 2 && renderSkillLevelStep()}
            {currentStep === 3 && renderQuizStep()}
        </div>
    )
}
