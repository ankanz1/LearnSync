"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { BookOpen, MessageSquare, Layers, FileText, Lock, CheckCircle2, Circle } from "lucide-react"

interface Step {
    title: string
    type: 'lesson' | 'flashcard' | 'qa' | 'project'
    description: string
    estimated_minutes: number
}

interface Module {
    title: string
    description: string
    steps: Step[]
}

interface Roadmap {
    id: string
    goal: string
    skill_level: string
    modules: Module[]
    status: string
    created_at: string
}

interface StepProgress {
    module_index: number
    step_index: number
    status: 'not_started' | 'in_progress' | 'completed'
}

const STEP_ICONS = {
    lesson: BookOpen,
    flashcard: Layers,
    qa: MessageSquare,
    project: FileText,
}

const STEP_COLORS = {
    lesson: 'text-cyan',
    flashcard: 'text-violet',
    qa: 'text-green',
    project: 'text-amber',
}

export default function RoadmapPage() {
    const params = useParams()
    const router = useRouter()
    const [roadmap, setRoadmap] = useState<Roadmap | null>(null)
    const [progress, setProgress] = useState<StepProgress[]>([])
    const [loading, setLoading] = useState(true)
    const [expandedModules, setExpandedModules] = useState<number[]>([0]) // First module expanded by default

    useEffect(() => {
        fetchRoadmap()
    }, [params.id])

    const fetchRoadmap = async () => {
        try {
            const response = await fetch(`/api/roadmaps/${params.id}`)

            if (!response.ok) {
                throw new Error('Failed to fetch roadmap')
            }

            const data = await response.json()
            setRoadmap(data.roadmap)
            setProgress(data.progress)
        } catch (error) {
            console.error(error)
            toast.error("Failed to load roadmap")
            router.push('/dashboard')
        } finally {
            setLoading(false)
        }
    }

    const getStepStatus = (moduleIndex: number, stepIndex: number): 'locked' | 'active' | 'in_progress' | 'completed' => {
        const stepProgress = progress.find(
            p => p.module_index === moduleIndex && p.step_index === stepIndex
        )

        if (stepProgress?.status === 'completed') return 'completed'
        if (stepProgress?.status === 'in_progress') return 'in_progress'

        // Check if previous step is completed
        if (stepIndex === 0 && moduleIndex === 0) return 'active' // First step is always active

        // Check previous step in same module
        if (stepIndex > 0) {
            const prevStepProgress = progress.find(
                p => p.module_index === moduleIndex && p.step_index === stepIndex - 1
            )
            if (prevStepProgress?.status === 'completed') return 'active'
            return 'locked'
        }

        // Check last step of previous module
        if (moduleIndex > 0 && roadmap) {
            const prevModule = roadmap.modules[moduleIndex - 1]
            const lastStepIndex = prevModule.steps.length - 1
            const prevModuleLastStep = progress.find(
                p => p.module_index === moduleIndex - 1 && p.step_index === lastStepIndex
            )
            if (prevModuleLastStep?.status === 'completed') return 'active'
        }

        return 'locked'
    }

    const getModuleCompletion = (moduleIndex: number): number => {
        if (!roadmap) return 0
        const module = roadmap.modules[moduleIndex]
        const completedSteps = module.steps.filter((_, stepIndex) =>
            getStepStatus(moduleIndex, stepIndex) === 'completed'
        ).length
        return Math.round((completedSteps / module.steps.length) * 100)
    }

    const handleStepClick = (moduleIndex: number, stepIndex: number, step: Step) => {
        const status = getStepStatus(moduleIndex, stepIndex)

        if (status === 'locked') {
            toast.error("Complete previous steps to unlock this one")
            return
        }

        // Navigate to appropriate page based on step type
        const routes = {
            lesson: `/lesson?roadmap_id=${params.id}&module=${moduleIndex}&step=${stepIndex}`,
            flashcard: `/flashcards?roadmap_id=${params.id}&module=${moduleIndex}&step=${stepIndex}`,
            qa: `/chat?roadmap_id=${params.id}&module=${moduleIndex}&step=${stepIndex}`,
            project: `/project?roadmap_id=${params.id}&module=${moduleIndex}&step=${stepIndex}`,
        }

        router.push(routes[step.type])
    }

    const toggleModule = (index: number) => {
        setExpandedModules(prev =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        )
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-4">⏳</div>
                    <p className="text-text-secondary">Loading your roadmap...</p>
                </div>
            </div>
        )
    }

    if (!roadmap) {
        return null
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Button
                        variant="outline"
                        onClick={() => router.push('/dashboard')}
                        className="mb-4 bg-surface-alt border-border"
                    >
                        ← Back to Dashboard
                    </Button>

                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-title text-white mb-2">{roadmap.goal}</h1>
                            <div className="flex items-center gap-4 text-sm text-text-secondary">
                                <span className="capitalize">{roadmap.skill_level} Level</span>
                                <span>•</span>
                                <span>{roadmap.modules.length} Modules</span>
                                <span>•</span>
                                <span>
                                    {roadmap.modules.reduce((acc, m) => acc + m.steps.length, 0)} Steps
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modules */}
                <div className="space-y-6">
                    {roadmap.modules.map((module, moduleIndex) => {
                        const completion = getModuleCompletion(moduleIndex)
                        const isExpanded = expandedModules.includes(moduleIndex)

                        return (
                            <Card key={moduleIndex} className="bg-surface border-border-subtle overflow-hidden">
                                {/* Module Header */}
                                <button
                                    onClick={() => toggleModule(moduleIndex)}
                                    className="w-full p-6 text-left hover:bg-surface-alt/50 transition-colors"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <span className="text-accent font-semibold">
                                                Module {moduleIndex + 1}
                                            </span>
                                            <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                                        </div>
                                        <span className="text-text-secondary text-sm">{completion}% Complete</span>
                                    </div>

                                    <p className="text-text-secondary mb-4">{module.description}</p>

                                    {/* Progress Bar */}
                                    <div className="w-full bg-surface-alt rounded-full h-2">
                                        <div
                                            className="bg-accent h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${completion}%` }}
                                        />
                                    </div>
                                </button>

                                {/* Module Steps */}
                                {isExpanded && (
                                    <div className="border-t border-border-subtle p-6 space-y-3">
                                        {module.steps.map((step, stepIndex) => {
                                            const status = getStepStatus(moduleIndex, stepIndex)
                                            const Icon = STEP_ICONS[step.type]
                                            const isLocked = status === 'locked'
                                            const isCompleted = status === 'completed'

                                            return (
                                                <button
                                                    key={stepIndex}
                                                    onClick={() => handleStepClick(moduleIndex, stepIndex, step)}
                                                    disabled={isLocked}
                                                    className={`w-full p-4 rounded-button border transition-all text-left ${isLocked
                                                            ? 'bg-surface-alt border-border-subtle opacity-50 cursor-not-allowed'
                                                            : isCompleted
                                                                ? 'bg-green-dim border-green/30 hover:border-green'
                                                                : 'bg-surface-alt border-border hover:border-accent'
                                                        }`}
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className={`mt-1 ${STEP_COLORS[step.type]}`}>
                                                            {isLocked ? (
                                                                <Lock className="w-5 h-5" />
                                                            ) : isCompleted ? (
                                                                <CheckCircle2 className="w-5 h-5 text-green" />
                                                            ) : (
                                                                <Icon className="w-5 h-5" />
                                                            )}
                                                        </div>

                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <h4 className="font-medium text-white">{step.title}</h4>
                                                                <span className={`text-xs px-2 py-0.5 rounded-tag ${step.type === 'lesson' ? 'bg-cyan-dim text-cyan' :
                                                                        step.type === 'flashcard' ? 'bg-violet-dim text-violet' :
                                                                            step.type === 'qa' ? 'bg-green-dim text-green' :
                                                                                'bg-amber-dim text-amber'
                                                                    }`}>
                                                                    {step.type}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-text-secondary mb-2">{step.description}</p>
                                                            <span className="text-xs text-text-muted">
                                                                ⏱️ ~{step.estimated_minutes} minutes
                                                            </span>
                                                        </div>

                                                        {isCompleted && (
                                                            <div className="text-green text-sm font-medium">
                                                                ✓ Done
                                                            </div>
                                                        )}
                                                    </div>
                                                </button>
                                            )
                                        })}
                                    </div>
                                )}
                            </Card>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
