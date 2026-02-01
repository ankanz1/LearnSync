"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface Roadmap {
    id: string
    goal: string
    skill_level: string
    modules: any[]
    status: string
    created_at: string
}

export default function DashboardPage() {
    const router = useRouter()
    const [roadmaps, setRoadmaps] = useState<Roadmap[]>([])
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const supabase = createClient()

            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                router.push('/login')
                return
            }

            // Fetch profile
            const { data: profileData } = await supabase
                .from('profiles')
                .select('display_name, current_streak_days')
                .eq('id', user.id)
                .single()

            setProfile(profileData)

            // Fetch roadmaps
            const { data: roadmapsData } = await supabase
                .from('roadmaps')
                .select('*')
                .eq('user_id', user.id)
                .eq('status', 'active')
                .order('created_at', { ascending: false })

            setRoadmaps(roadmapsData || [])
        } catch (error) {
            console.error(error)
            toast.error("Failed to load dashboard")
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push('/')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-4">⏳</div>
                    <p className="text-text-secondary">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-title text-white mb-2">
                            Welcome back, {profile?.display_name || "Learner"}!
                        </h1>
                        <p className="text-text-secondary">
                            Your learning dashboard
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={handleLogout}
                        className="bg-surface-alt border-border"
                    >
                        Logout
                    </Button>
                </div>

                {/* Streak Display */}
                {profile?.current_streak_days > 0 && (
                    <div className="bg-surface border border-border-subtle rounded-card p-6 mb-8 inline-block">
                        <div className="flex items-center gap-3">
                            <span className="text-4xl">🔥</span>
                            <div>
                                <div className="text-2xl font-bold text-accent">
                                    {profile.current_streak_days} day streak!
                                </div>
                                <div className="text-sm text-text-muted">Keep it going!</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Roadmaps */}
                {roadmaps.length > 0 ? (
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-section text-white">Your Roadmaps</h2>
                            {roadmaps.length < 3 && (
                                <Button
                                    onClick={() => router.push('/onboarding')}
                                    className="bg-accent hover:brightness-110"
                                >
                                    + New Roadmap
                                </Button>
                            )}
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {roadmaps.map((roadmap) => (
                                <Card
                                    key={roadmap.id}
                                    className="bg-surface border-border-subtle p-6 hover:border-accent transition-all cursor-pointer"
                                    onClick={() => router.push(`/roadmap/${roadmap.id}`)}
                                >
                                    <div className="mb-4">
                                        <span className="text-xs text-accent font-semibold uppercase tracking-wide">
                                            {roadmap.skill_level}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2">
                                        {roadmap.goal}
                                    </h3>

                                    <div className="space-y-2 text-sm text-text-secondary mb-4">
                                        <div className="flex items-center gap-2">
                                            <span>📚</span>
                                            <span>{roadmap.modules.length} modules</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span>📝</span>
                                            <span>
                                                {roadmap.modules.reduce((acc: number, m: any) => acc + m.steps.length, 0)} steps
                                            </span>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full bg-accent-dim text-accent border border-accent/30 hover:bg-accent hover:text-white"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            router.push(`/roadmap/${roadmap.id}`)
                                        }}
                                    >
                                        Continue Learning →
                                    </Button>
                                </Card>
                            ))}
                        </div>

                        {roadmaps.length >= 3 && (
                            <p className="text-center text-text-muted text-sm mt-6">
                                You've reached the maximum of 3 active roadmaps. Complete or archive one to create a new roadmap.
                            </p>
                        )}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="bg-surface border border-border-subtle rounded-card p-12 text-center">
                        <div className="text-6xl mb-4">🗺️</div>
                        <h2 className="text-section text-white mb-2">No roadmaps yet</h2>
                        <p className="text-text-secondary mb-6">
                            Create your first learning roadmap to get started
                        </p>
                        <Button
                            onClick={() => router.push('/onboarding')}
                            className="bg-accent hover:brightness-110 text-white font-semibold px-6 py-3"
                        >
                            Create Roadmap
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
