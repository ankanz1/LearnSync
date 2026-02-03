"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { motion } from "framer-motion"

interface Roadmap {
    id: string
    goal: string
    skill_level: string
    modules: any[]
    status: string
    created_at: string
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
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
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="text-4xl mb-4">⏳</div>
                    <p className="text-text-secondary">Loading dashboard...</p>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen p-8">
            <motion.div
                className="max-w-6xl mx-auto"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Header */}
                <motion.div
                    className="flex items-center justify-between mb-8"
                    variants={itemVariants}
                >
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">
                            Welcome back, {profile?.display_name || "Learner"}!
                        </h1>
                        <p className="text-text-secondary">
                            Your learning dashboard
                        </p>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="outline"
                            onClick={handleLogout}
                            className="bg-surface-alt border-border hover:border-accent transition-colors"
                        >
                            Logout
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Streak Display */}
                {profile?.current_streak_days > 0 && (
                    <motion.div
                        className="bg-surface border border-border-subtle rounded-xl p-6 mb-8 inline-block"
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(99, 102, 241, 0.1)" }}
                    >
                        <div className="flex items-center gap-3">
                            <motion.span
                                className="text-4xl"
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                            >
                                🔥
                            </motion.span>
                            <div>
                                <motion.div
                                    className="text-2xl font-bold text-accent"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                >
                                    {profile.current_streak_days} day streak!
                                </motion.div>
                                <div className="text-sm text-text-muted">Keep it going!</div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Roadmaps */}
                {roadmaps.length > 0 ? (
                    <motion.div variants={itemVariants}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-semibold text-white">Your Roadmaps</h2>
                            {roadmaps.length < 3 && (
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                        onClick={() => router.push('/onboarding')}
                                        className="bg-accent hover:brightness-110 transition-all"
                                    >
                                        + New Roadmap
                                    </Button>
                                </motion.div>
                            )}
                        </div>

                        <motion.div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                            variants={containerVariants}
                        >
                            {roadmaps.map((roadmap, index) => (
                                <motion.div
                                    key={roadmap.id}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -4,
                                        boxShadow: "0 8px 24px rgba(99, 102, 241, 0.1)",
                                        borderColor: "rgba(99, 102, 241, 0.3)"
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card
                                        className="bg-surface border-border-subtle p-6 hover:border-accent transition-all cursor-pointer h-full"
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

                                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                            <Button
                                                className="w-full bg-accent-dim text-accent border border-accent/30 hover:bg-accent hover:text-white transition-all"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    router.push(`/roadmap/${roadmap.id}`)
                                                }}
                                            >
                                                Continue Learning →
                                            </Button>
                                        </motion.div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>

                        {roadmaps.length >= 3 && (
                            <motion.p
                                className="text-center text-text-muted text-sm mt-6"
                                variants={itemVariants}
                            >
                                You've reached the maximum of 3 active roadmaps. Complete or archive one to create a new roadmap.
                            </motion.p>
                        )}
                    </motion.div>
                ) : (
                    /* Empty State */
                    <motion.div
                        className="bg-surface border border-border-subtle rounded-xl p-12 text-center"
                        variants={itemVariants}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-6xl mb-4">🗺️</div>
                        <h2 className="text-2xl font-semibold text-white mb-2">No roadmaps yet</h2>
                        <p className="text-text-secondary mb-6">
                            Create your first learning roadmap to get started
                        </p>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                onClick={() => router.push('/onboarding')}
                                className="bg-accent hover:brightness-110 text-white font-semibold px-6 py-3"
                            >
                                Create Roadmap
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    )
}
