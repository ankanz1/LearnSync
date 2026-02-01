import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function OnboardingPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect("/login")
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-2xl w-full text-center">
                <div className="mb-8">
                    <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-tag px-4 py-2 mb-6">
                        <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_rgba(99,102,241,1)]"></span>
                        <span className="text-label text-accent">Onboarding</span>
                    </div>

                    <h1 className="text-title text-white mb-4">
                        Let's build your learning roadmap
                    </h1>
                    <p className="text-xl text-text-secondary">
                        We'll create a personalized path based on your goals and current skill level
                    </p>
                </div>

                <div className="bg-surface border border-border-subtle rounded-card p-12">
                    <div className="text-6xl mb-6">🚧</div>
                    <h2 className="text-section text-white mb-2">
                        Onboarding Flow Coming Soon
                    </h2>
                    <p className="text-text-secondary mb-6">
                        The onboarding experience is currently under development. This will include:
                    </p>
                    <ul className="text-left text-text-secondary space-y-2 max-w-md mx-auto mb-8">
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-1">✓</span>
                            <span>Setting your learning goal</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-1">✓</span>
                            <span>Selecting your skill level</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-1">✓</span>
                            <span>Optional knowledge assessment quiz</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-1">✓</span>
                            <span>AI-generated personalized roadmap</span>
                        </li>
                    </ul>
                    <p className="text-sm text-text-muted">
                        This feature will be available in the next development phase
                    </p>
                </div>
            </div>
        </div>
    )
}
