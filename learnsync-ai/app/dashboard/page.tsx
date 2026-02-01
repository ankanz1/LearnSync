import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect("/login")
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, current_streak_days")
        .eq("id", user.id)
        .single()

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-title text-white mb-2">
                        Welcome back, {profile?.display_name || "Learner"}!
                    </h1>
                    <p className="text-text-secondary">
                        Your learning dashboard
                    </p>
                </div>

                {/* Streak Display */}
                {profile?.current_streak_days ? (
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
                ) : null}

                {/* Empty State */}
                <div className="bg-surface border border-border-subtle rounded-card p-12 text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <h2 className="text-section text-white mb-2">No roadmaps yet</h2>
                    <p className="text-text-secondary mb-6">
                        Create your first learning roadmap to get started
                    </p>
                    <a
                        href="/onboarding"
                        className="inline-block bg-accent hover:brightness-110 text-white font-semibold px-6 py-3 rounded-button"
                    >
                        Create Roadmap
                    </a>
                </div>
            </div>
        </div>
    )
}
