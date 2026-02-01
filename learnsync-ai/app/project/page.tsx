"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function ProjectPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const roadmapId = searchParams.get('roadmap_id')
    const module = searchParams.get('module')
    const step = searchParams.get('step')

    return (
        <div className="min-h-screen bg-bg p-8">
            <div className="max-w-4xl mx-auto">
                <Button
                    variant="outline"
                    onClick={() => router.push(`/roadmap/${roadmapId}`)}
                    className="mb-6 bg-surface-alt border-border"
                >
                    ← Back to Roadmap
                </Button>

                <Card className="bg-surface border-border-subtle p-12 text-center">
                    <div className="text-6xl mb-6">📝</div>
                    <h1 className="text-3xl font-bold text-white mb-4">
                        Project Assignments & AI Review
                    </h1>
                    <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
                        This feature is coming soon! Project assignments will include:
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8 text-left">
                        <div className="bg-surface-alt border border-border-subtle rounded-lg p-4">
                            <div className="text-amber mb-2">✓</div>
                            <div className="text-sm text-white font-medium mb-1">AI-Generated Briefs</div>
                            <div className="text-xs text-text-muted">Clear project requirements and criteria</div>
                        </div>

                        <div className="bg-surface-alt border border-border-subtle rounded-lg p-4">
                            <div className="text-amber mb-2">✓</div>
                            <div className="text-sm text-white font-medium mb-1">Code Submission</div>
                            <div className="text-xs text-text-muted">Submit your work for AI evaluation</div>
                        </div>

                        <div className="bg-surface-alt border border-border-subtle rounded-lg p-4">
                            <div className="text-amber mb-2">✓</div>
                            <div className="text-sm text-white font-medium mb-1">Detailed Feedback</div>
                            <div className="text-xs text-text-muted">What worked, what to improve, suggestions</div>
                        </div>

                        <div className="bg-surface-alt border border-border-subtle rounded-lg p-4">
                            <div className="text-amber mb-2">✓</div>
                            <div className="text-sm text-white font-medium mb-1">3 Attempts Max</div>
                            <div className="text-xs text-text-muted">Resubmit until you pass or reach limit</div>
                        </div>
                    </div>

                    <div className="text-sm text-text-muted">
                        Module {module}, Step {step} • Coming in Day 11
                    </div>
                </Card>
            </div>
        </div>
    )
}
