# LearnSync AI - Development TODO List
**MVP Timeline: 14 Days | Solo Build | $0 Budget**

---

## 📋 Phase 1: Foundation & Auth (Days 1-3)

### Day 1: Project Setup & Infrastructure (~5 hrs)

- [ ] **Initialize Next.js Project**
  - [ ] Run `npx create-next-app@latest learnsync-ai` with TypeScript + Tailwind + App Router
  - [ ] Install core packages: `@supabase/supabase-js`, `@supabase/auth-helpers-nextjs`, `@huggingface/inference`, `zustand`, `react-hook-form`, `zod`, `resend`, `lucide-react`
  - [ ] Install shadcn/ui: `npx shadcn-ui@latest init`
  - [ ] Add shadcn components: button, input, card, textarea, toast

- [ ] **Supabase Database Setup**
  - [ ] Create new Supabase project (choose nearest region)
  - [ ] Note Project URL, anon key, and service_role key
  - [ ] Create `profiles` table with columns: id (uuid, PK, FK to auth.users), display_name (text, NOT NULL), onboarding_complete (boolean, default false), current_streak_days (integer, default 0), last_activity_date (date), created_at, updated_at
  - [ ] Create `roadmaps` table with columns: id (uuid, PK), user_id (uuid, FK), goal (text, max 200), skill_level (text enum), quiz_results (jsonb), modules (jsonb, NOT NULL), status (text enum, default 'active'), created_at, updated_at
  - [ ] Create `step_progress` table with columns: id (uuid, PK), user_id (uuid, FK), roadmap_id (uuid, FK), module_index (integer), step_index (integer), step_type (text enum), status (text enum), lesson_current_page (integer), lesson_help_count (integer, default 0), completed_at, created_at
  - [ ] Create `project_submissions` table with columns: id (uuid, PK), user_id (uuid, FK), roadmap_id (uuid, FK), module_index, step_index, attempt_number (1-3), submission_text (text), ai_feedback (jsonb), passed (boolean), created_at
  - [ ] Create `ai_content_cache` table with columns: id (uuid, PK), roadmap_id (uuid, FK), module_index, step_index, content_type (text enum), content (jsonb), created_at
  - [ ] Apply Row-Level Security (RLS) policies on all tables: `user_id = auth.uid()`
  - [ ] Create `updated_at` trigger function for auto-updating timestamps
  - [ ] Test connection with manual INSERT

- [ ] **Environment Configuration**
  - [ ] Create `.env.local` file
  - [ ] Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] Add `SUPABASE_SERVICE_ROLE_KEY` (server-only)
  - [ ] Add placeholder for `HUGGINGFACE_TOKEN`, `RESEND_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
  - [ ] Verify Supabase client connection from local

- [ ] **Tailwind Design System Setup**
  - [ ] Update `tailwind.config.js` with custom color tokens from PRD (bg: #0a0a0f, surface: #13131a, accent: #6366f1, etc.)
  - [ ] Add custom font family: Inter
  - [ ] Add custom spacing, border radius, and typography scales
  - [ ] Create global CSS with dark mode baseline (#0a0a0f background)

- [ ] **Layout Shell**
  - [ ] Create root layout with sidebar navigation (240px width)
  - [ ] Add placeholder nav links: Dashboard, Roadmaps, Settings
  - [ ] Add logo/brand at top of sidebar
  - [ ] Implement active route highlighting
  - [ ] Make sidebar responsive (collapse to hamburger on mobile)

### Day 2: Auth System (~5 hrs)

- [ ] **Supabase Auth Client Setup**
  - [ ] Configure `createBrowserClient` for client-side auth
  - [ ] Configure `createServerClient` for server-side auth
  - [ ] Set up Next.js middleware for session refresh on every request
  - [ ] Implement protected route logic: redirect to /login if no session

- [ ] **Sign Up Page**
  - [ ] Create `/signup` page with form fields: email, password, display_name
  - [ ] Add react-hook-form + zod validation (password: min 8 chars, 1 uppercase, 1 number)
  - [ ] Implement Supabase `signUp` call
  - [ ] Show "Check your email for verification" success state
  - [ ] Add Google OAuth button

- [ ] **Log In Page**
  - [ ] Create `/login` page with email + password form
  - [ ] Add react-hook-form + zod validation
  - [ ] Implement Supabase `signInWithPassword`
  - [ ] Add Google OAuth button
  - [ ] Redirect to dashboard on success, or /onboarding if `onboarding_complete = false`

- [ ] **Google OAuth Flow**
  - [ ] Enable Google provider in Supabase Auth settings
  - [ ] Set up Google Cloud Console OAuth 2.0 Client ID
  - [ ] Create `/auth/callback` route handler for OAuth redirect
  - [ ] Test full Google sign-in → profile creation → redirect to dashboard

- [ ] **Email Verification**
  - [ ] Configure Resend API key in Supabase
  - [ ] Set up email verification template
  - [ ] Test verification email delivery
  - [ ] Implement email verification required before full access

- [ ] **Session Management**
  - [ ] Implement logout functionality (clear session + cookies)
  - [ ] Add session persistence across page refreshes
  - [ ] Add middleware check: if session exists but `onboarding_complete = false`, redirect to /onboarding

### Day 3: Landing Page + HF Integration (~5 hrs)

- [ ] **Landing Page**
  - [ ] Create static `/` landing page (no auth required)
  - [ ] Add hero section with value prop: "AI-powered adaptive learning platform"
  - [ ] Add "How it works" section (3 steps: Set goal → AI builds roadmap → Learn by doing)
  - [ ] Add CTA button linking to `/signup`
  - [ ] Style to Linear aesthetic (dark, minimal, clean)

- [ ] **Hugging Face Integration**
  - [ ] Get HF API token from huggingface.co (Read permission)
  - [ ] Add `HUGGINGFACE_TOKEN` to `.env.local`
  - [ ] Create `lib/huggingface.ts` utility with HfInference instance
  - [ ] Export helper functions for AI calls (server-side only)
  - [ ] Set model: `mistralai/Mistral-7B-Instruct-v0.3`
  - [ ] Configure: `temperature: 0.3`, `max_new_tokens: 2048`

- [ ] **Test HF Connection**
  - [ ] Create test API route `/api/test-hf`
  - [ ] Call Mistral-7B with simple prompt
  - [ ] Verify response, log output
  - [ ] Delete test route after verification

- [ ] **JSON Parsing Utility**
  - [ ] Create `lib/parseAIResponse.ts` helper
  - [ ] Handle JSON extraction from markdown code blocks
  - [ ] Add error handling + fallback for malformed JSON
  - [ ] Test with sample HF responses

---

## 🎯 Phase 2: Onboarding & Roadmap Generation (Days 4-6)

### Day 4: Onboarding — Goal + Skill Level (~5 hrs)

- [ ] **Zustand Onboarding Store**
  - [ ] Create `stores/useOnboardingStore.ts`
  - [ ] State: `goal` (string), `skill_level` (string), `quiz_questions` (array), `quiz_answers` (array), `current_step` (number)
  - [ ] Actions: `setGoal`, `setSkillLevel`, `setQuizQuestions`, `setQuizAnswers`, `nextStep`, `resetOnboarding`

- [ ] **Onboarding Step 1: Goal Input**
  - [ ] Create `/onboarding` page with multi-step flow
  - [ ] Add text input for goal (max 200 chars with live counter)
  - [ ] Add validation: goal must be at least 10 chars
  - [ ] Add "Next" button (disabled if invalid)
  - [ ] Show progress indicator (Step 1/3 or 1/2 depending on path)

- [ ] **Onboarding Step 2: Skill Level Selection**
  - [ ] Create three selection cards: Beginner / Intermediate / Advanced
  - [ ] Add descriptions for each level
  - [ ] Implement tap-to-select with visual feedback (accent border)
  - [ ] Add "Continue" button
  - [ ] Store selection in Zustand

- [ ] **Conditional Routing Logic**
  - [ ] If Beginner selected → skip to roadmap generation (loading state)
  - [ ] If Intermediate/Advanced → navigate to Step 3 (quiz)
  - [ ] Update progress indicator based on path

### Day 5: Quiz + Roadmap Generation (~6 hrs)

- [ ] **API Route: Generate Quiz**
  - [ ] Create `/api/ai/generate-quiz` POST endpoint
  - [ ] Build system prompt: "Act as education expert, output ONLY valid JSON array"
  - [ ] Include user's goal and skill_level in prompt (wrapped in XML tags for safety)
  - [ ] Request 8-12 questions with types: multiple_choice or short_answer
  - [ ] Parse JSON response
  - [ ] Implement fallback: hardcoded generic quiz for beginner/intermediate/advanced
  - [ ] Add rate limiting: 5 requests/minute per user
  - [ ] Add input validation with zod

- [ ] **Quiz UI (Step 3)**
  - [ ] Fetch questions from `/api/ai/generate-quiz`
  - [ ] Show loading state while generating
  - [ ] Render questions one at a time or all at once
  - [ ] Multiple choice: radio buttons
  - [ ] Short answer: text input
  - [ ] Add "Submit Quiz" button at end
  - [ ] Store answers in Zustand

- [ ] **API Route: Create Roadmap**
  - [ ] Create `/api/roadmaps` POST endpoint
  - [ ] Accept: `goal`, `skill_level`, `quiz_results` (nullable)
  - [ ] Check user has < 3 active roadmaps (return 400 if limit reached)
  - [ ] Build system prompt with exact JSON schema for modules array
  - [ ] Include goal, skill_level, quiz_results in prompt
  - [ ] Request 4-8 modules, each with 3-6 steps
  - [ ] Parse and validate JSON structure
  - [ ] Save to `roadmaps` table
  - [ ] Update `profiles.onboarding_complete = true`
  - [ ] Implement fallback: generic template roadmap based on goal keywords
  - [ ] Add retry logic (2 attempts on HF failure)

- [ ] **Roadmap Generation Loading State**
  - [ ] Show "Building your personalized roadmap..." with spinner
  - [ ] Block navigation during generation
  - [ ] Display progress messages (optional): "Analyzing your goal...", "Structuring modules..."
  - [ ] On success: redirect to `/roadmap/[roadmap_id]`
  - [ ] On error: show friendly message + retry button

- [ ] **Prompt Engineering & Testing**
  - [ ] Test roadmap generation with 10+ different goals
  - [ ] Verify JSON output is valid and well-structured
  - [ ] Iterate on prompt until reliability is high (>90% success rate)
  - [ ] Test fallback triggers correctly on HF failure

### Day 6: Roadmap View Screen (~5 hrs)

- [ ] **API Routes for Roadmap Data**
  - [ ] Create `/api/roadmaps` GET endpoint (fetch all user roadmaps)
  - [ ] Create `/api/roadmaps/[roadmap_id]` GET endpoint (fetch single roadmap)
  - [ ] Create `/api/progress/[roadmap_id]` GET endpoint (fetch all step_progress for roadmap)
  - [ ] Add RLS validation: user can only access their own roadmaps

- [ ] **Roadmap Page UI**
  - [ ] Create `/roadmap/[roadmap_id]` page
  - [ ] Fetch roadmap + step_progress data
  - [ ] Render modules as expandable/collapsible sections
  - [ ] Show module title, description, and completion %
  - [ ] Render steps within each module

- [ ] **Step Status Logic**
  - [ ] Calculate step status: locked / active / in_progress / completed
  - [ ] First step of Module 0 is always "active"
  - [ ] A step is "locked" if any previous step in same module is not completed
  - [ ] Show checkmark icon for completed steps
  - [ ] Highlight active step with accent color border

- [ ] **Step Type Icons & Tags**
  - [ ] Add icons: Lesson 📖, Flashcard 🃏, Q&A 💬, Project 📝
  - [ ] Show step type tag on each step card
  - [ ] Display estimated time (from `estimated_minutes` in roadmap JSON)

- [ ] **Click-to-Enter Step**
  - [ ] Make active steps clickable
  - [ ] Navigate to appropriate screen based on step type:
    - Lesson → `/lesson?roadmap_id=X&module=Y&step=Z`
    - Flashcard → `/flashcards?roadmap_id=X&module=Y&step=Z`
    - Q&A → `/chat?roadmap_id=X&module=Y&step=Z`
    - Project → `/project?roadmap_id=X&module=Y&step=Z`
  - [ ] Locked steps show tooltip: "Complete previous steps to unlock"

- [ ] **Module Completion Progress**
  - [ ] Calculate completion % from step_progress rows
  - [ ] Show progress bar under each module header
  - [ ] Update in real-time when steps are completed

---

## 📚 Phase 3: Learning Modules (Days 7-9)

### Day 7: Lesson Pages (~5 hrs)

- [ ] **API Route: Generate Lesson**
  - [ ] Create `/api/ai/generate-lesson` POST endpoint
  - [ ] Check `ai_content_cache` first (roadmap_id, module_index, step_index, 'lesson_pages')
  - [ ] If cache hit: return cached content
  - [ ] If cache miss: call HF to generate 3-5 lesson pages
  - [ ] System prompt: request JSON array with page_number, title, explanation, example, has_code
  - [ ] Include module title, step title, roadmap goal in prompt for context
  - [ ] Parse JSON, save to cache, return
  - [ ] Fallback: single-page lesson with generic explanation from step title
  - [ ] Add rate limiting: 5 requests/minute

- [ ] **Lesson Page UI**
  - [ ] Create `/lesson` page
  - [ ] Parse URL params: roadmap_id, module, step
  - [ ] Fetch lesson pages from `/api/ai/generate-lesson`
  - [ ] Show loading skeleton while fetching
  - [ ] Render current page: title, explanation, example
  - [ ] Add syntax highlighting for code blocks (use `react-syntax-highlighter` or similar)

- [ ] **"Got it" / "Need help" Buttons**
  - [ ] Add two buttons at bottom of each page
  - [ ] "Got it" → advance to next page (or complete if last page)
  - [ ] "Need help" → call `/api/ai/generate-help` with current page content
  - [ ] Show help response inline below explanation
  - [ ] Track help attempts (max 2 per lesson)
  - [ ] Update `step_progress.lesson_help_count`

- [ ] **API Route: Generate Help**
  - [ ] Create `/api/ai/generate-help` POST endpoint
  - [ ] Accept: roadmap_id, module_index, step_index, page_number, original_explanation
  - [ ] Prompt: "Rewrite this explanation using a simpler analogy or different approach"
  - [ ] Return plain text (max 100 words)
  - [ ] Not cached (too specific)
  - [ ] Fallback: "Try breaking this concept into smaller parts. Use the chat tutor below to ask!"

- [ ] **Page Navigation**
  - [ ] Add "Previous" / "Next" buttons
  - [ ] Show progress indicator: "Page 2 of 4"
  - [ ] Update `step_progress.lesson_current_page` on each navigation
  - [ ] Disable "Previous" on first page
  - [ ] Change "Next" to "Complete Lesson" on last page

- [ ] **Lesson Completion**
  - [ ] On last page "Got it", call `/api/progress/step` PUT endpoint
  - [ ] Set status = 'completed', completed_at = now()
  - [ ] Update streak calculation (see Day 12)
  - [ ] Redirect back to roadmap view
  - [ ] Show success toast: "Lesson completed!"

### Day 8: Flashcard Drill (~5 hrs)

- [ ] **API Route: Generate Flashcards**
  - [ ] Create `/api/ai/generate-flashcards` POST endpoint
  - [ ] Check cache first (same pattern as lessons)
  - [ ] If cache miss: call HF to generate 5-15 flashcards
  - [ ] System prompt: request JSON array with id, front (max 80 chars), back (max 150 chars)
  - [ ] Include module title, step title in prompt
  - [ ] Parse JSON, save to cache, return
  - [ ] Fallback: 5 generic flashcards based on step title
  - [ ] Add rate limiting: 5 requests/minute

- [ ] **Flashcard Flip Component**
  - [ ] Create CSS 3D flip animation with `transform-style: preserve-3d`
  - [ ] Front face shows `card.front`
  - [ ] Back face shows `card.back`
  - [ ] Click/tap anywhere on card to flip
  - [ ] Smooth 0.4s transition
  - [ ] Use `will-change: transform` for performance

- [ ] **Flashcard Drill UI**
  - [ ] Create `/flashcards` page
  - [ ] Fetch flashcards from `/api/ai/generate-flashcards`
  - [ ] Show loading state while fetching
  - [ ] Display current card (front initially)
  - [ ] Show card counter: "Card 3 of 12"

- [ ] **Self-Rating System**
  - [ ] After flip (back visible), show 3 buttons: Easy / Medium / Hard
  - [ ] Buttons only appear after flip
  - [ ] Easy/Medium → remove card from deck
  - [ ] Hard → push card to end of deck (will appear again)
  - [ ] Advance to next card after rating

- [ ] **Deck Logic**
  - [ ] Maintain local array of remaining cards
  - [ ] Track which cards have been rated
  - [ ] Session ends when all cards rated Easy or Medium at least once
  - [ ] Show progress bar: "X cards remaining"

- [ ] **Completion**
  - [ ] When deck empty, show "Drill Complete!" message
  - [ ] Call `/api/progress/step` to mark step as completed
  - [ ] Show "Back to Roadmap" button
  - [ ] Update streak

### Day 9: Rate Limiting + Error Handling (~4 hrs)

- [ ] **Rate Limiter Utility**
  - [ ] Create `lib/rateLimit.ts`
  - [ ] Implement in-memory Map keyed by `user_id`
  - [ ] Track timestamps of recent requests
  - [ ] Export `rateLimit(userId, endpoint, limitPerMinute)` function
  - [ ] Return true if allowed, false if rate limit exceeded
  - [ ] Clean up old entries periodically

- [ ] **Apply Rate Limits to API Routes**
  - [ ] `/api/ai/chat`: 10 requests/minute
  - [ ] `/api/ai/review-project`: 3 requests/minute
  - [ ] `/api/ai/generate-*`: 5 requests/minute
  - [ ] `/api/auth/signup`: 3 requests/minute per IP
  - [ ] All other routes: 30 requests/minute
  - [ ] Return 429 status with error message when exceeded

- [ ] **Global Error Handling**
  - [ ] Wrap all API routes in try/catch
  - [ ] AI routes: implement retry logic (2 attempts with 2s delay)
  - [ ] AI routes: return fallback content on failure
  - [ ] Non-AI routes: return structured error JSON: `{ error: string, code: string }`
  - [ ] Log errors with user_id and endpoint for debugging

- [ ] **Toast Notification Component**
  - [ ] Use shadcn toast component
  - [ ] Show toast on: AI fallback triggered, rate limit hit, network error
  - [ ] Auto-dismiss after 4 seconds
  - [ ] Different colors for error (rose), warning (amber), success (green)

- [ ] **Input Validation**
  - [ ] Create zod schemas for all API route inputs
  - [ ] Validate before any DB/AI operation
  - [ ] Return 400 with field-level errors on validation failure
  - [ ] Enforce limits: goal max 200 chars, submission_text max 10,000 chars, messages max 20 items

---

## 💬 Phase 4: Chat Tutor + Projects (Days 10-12)

### Day 10: Chat Tutor (~5 hrs)

- [ ] **Chat State Management**
  - [ ] Create Zustand store or use local React state for chat
  - [ ] State: `messages` (array of {role, content}), `isLoading` (boolean)
  - [ ] Actions: `addMessage`, `clearMessages`, `setLoading`

- [ ] **Chat UI**
  - [ ] Create `/chat` page
  - [ ] Show context badge at top: current module name
  - [ ] Message list (scrollable, auto-scroll to bottom)
  - [ ] User messages: right-aligned, accent background
  - [ ] AI messages: left-aligned, surface background
  - [ ] Input field at bottom with send button
  - [ ] Disable input while loading

- [ ] **Typing Indicator**
  - [ ] Show "AI is thinking..." with animated dots while waiting for response
  - [ ] Display below last message

- [ ] **API Route: Chat**
  - [ ] Create `/api/ai/chat` POST endpoint
  - [ ] Accept: roadmap_id, module_index, messages array
  - [ ] Fetch module title and description from roadmap
  - [ ] Build system prompt: "You are a patient, encouraging tutor for [module title]"
  - [ ] Include full message history (max 20 messages)
  - [ ] Call HF with conversation context
  - [ ] Return response text
  - [ ] Fallback: "I'm having trouble connecting. Try rephrasing or continue with the lesson."
  - [ ] Add rate limiting: 10 requests/minute

- [ ] **Message Limit Enforcement**
  - [ ] Client enforces max 20 messages in history
  - [ ] If limit reached, show notice: "Chat session full. Start a new session or continue with your lesson."
  - [ ] Add "Clear Chat" button to reset session

- [ ] **Q&A Step Completion**
  - [ ] Q&A step is completed after user has 3+ messages in chat
  - [ ] Show "Mark as Complete" button after 3 exchanges
  - [ ] Call `/api/progress/step` to mark completed
  - [ ] Redirect to roadmap

### Day 11: Project Submission + AI Review (~5 hrs)

- [ ] **API Route: Generate Project Brief**
  - [ ] Create `/api/ai/generate-project-brief` POST endpoint
  - [ ] Check cache first (roadmap_id, module_index, step_index, 'project_brief')
  - [ ] If cache miss: call HF to generate project brief
  - [ ] System prompt: request JSON with title, description, acceptance_criteria (3-5 strings)
  - [ ] Include module title, step title, roadmap goal in prompt
  - [ ] Parse JSON, save to cache, return
  - [ ] Fallback: generic project brief from step title
  - [ ] Add rate limiting: 5 requests/minute

- [ ] **Project Page UI**
  - [ ] Create `/project` page
  - [ ] Fetch project brief from `/api/ai/generate-project-brief`
  - [ ] Display: title, description, acceptance criteria (bulleted list)
  - [ ] Add large textarea for submission (10,000 char limit with counter)
  - [ ] Add "Submit for Review" button (disabled if empty)
  - [ ] Show attempt counter: "Attempt 1 of 3"

- [ ] **API Route: Review Project**
  - [ ] Create `/api/ai/review-project` POST endpoint
  - [ ] Accept: submission_text, acceptance_criteria array
  - [ ] Build prompt: "Evaluate this submission against these criteria"
  - [ ] Request JSON output: {what_worked, what_to_improve, suggestions, passed}
  - [ ] Parse JSON response
  - [ ] Not cached (unique per submission)
  - [ ] Fallback: passed=false with message "We couldn't complete the review. Please try again."
  - [ ] Add rate limiting: 3 requests/minute

- [ ] **API Route: Submit Project**
  - [ ] Create `/api/progress/submission` POST endpoint
  - [ ] Accept: roadmap_id, module_index, step_index, submission_text
  - [ ] Fetch project brief from cache
  - [ ] Count existing submissions for this step (max 3)
  - [ ] If at limit, return 400 error
  - [ ] Call `/api/ai/review-project` internally
  - [ ] Save to `project_submissions` table
  - [ ] If passed=true, mark step as completed in `step_progress`
  - [ ] Return submission + feedback

- [ ] **Feedback Display**
  - [ ] Show three sections with icons:
    - ✅ What worked (green background)
    - ⚠️ What to improve (amber background)
    - 💡 Suggestions (accent background)
  - [ ] Show status badge: "Pass" (green) or "Needs Work" (rose)
  - [ ] Update attempt counter

- [ ] **Resubmission Flow**
  - [ ] If "Needs Work", keep textarea editable
  - [ ] Show "Resubmit" button
  - [ ] Increment attempt counter on each submission
  - [ ] If attempt 3 used and still failed, show: "Move on and revisit later" link to roadmap
  - [ ] If passed, show "Project Complete!" and redirect to roadmap

### Day 12: Dashboard + Settings (~5 hrs)

- [ ] **Dashboard Page**
  - [ ] Create `/dashboard` page
  - [ ] Fetch all user roadmaps from `/api/roadmaps`
  - [ ] Fetch progress for each roadmap
  - [ ] Show each active roadmap as a card:
    - Goal/title
    - Overall completion % (progress bar)
    - "Resume" button linking to next active step
  - [ ] Show max 3 active roadmaps
  - [ ] If no roadmaps, show empty state: "Create your first roadmap" CTA

- [ ] **Streak Display**
  - [ ] Fetch `current_streak_days` from user profile
  - [ ] Show with fire icon 🔥
  - [ ] Display prominently on dashboard
  - [ ] Show "X day streak!" message

- [ ] **Settings Page**
  - [ ] Create `/settings` page
  - [ ] Display name field (editable)
  - [ ] Email field (read-only, from auth.users)
  - [ ] Change password form (current password + new password)
  - [ ] "Delete Account" section with confirmation input

- [ ] **API Route: Change Password**
  - [ ] Create `/api/auth/password` PUT endpoint
  - [ ] Accept: current_password, new_password
  - [ ] Verify current password via Supabase
  - [ ] Update password via Supabase `updateUser`
  - [ ] Return success or error

- [ ] **API Route: Delete Account**
  - [ ] Create `/api/auth/account` DELETE endpoint
  - [ ] Accept: confirmation string (must equal "DELETE MY ACCOUNT")
  - [ ] Delete auth.users row (cascades to all related tables)
  - [ ] Invalidate session
  - [ ] Return success
  - [ ] Client redirects to landing page

- [ ] **Streak Calculation Logic**
  - [ ] In `/api/progress/step` PUT endpoint:
    - If `last_activity_date` is yesterday → increment `current_streak_days`
    - If `last_activity_date` is today → no change
    - If `last_activity_date` is older than yesterday → reset to 1
    - Update `last_activity_date` to today
  - [ ] Update `profiles` table with new streak value

---

## 🎨 Phase 5: Polish & Launch (Days 13-14)

### Day 13: UI Polish Pass (~5 hrs)

- [ ] **Design Consistency Audit**
  - [ ] Walk through every screen
  - [ ] Verify background colors match: bg #0a0a0f, surface #13131a, surface-alt #1a1a24
  - [ ] Verify accent color #6366f1 used consistently
  - [ ] Check all card styles: border #1e1e2a, border-radius 10-12px, padding 16-24px
  - [ ] Check all button styles match design system
  - [ ] Verify typography: Inter font, correct sizes and weights

- [ ] **Loading States**
  - [ ] Every data-fetching page shows skeleton loader (not blank screen)
  - [ ] Every AI call shows spinner with context text
  - [ ] Add loading states to: roadmap view, lesson pages, flashcards, chat, project

- [ ] **Empty States**
  - [ ] Dashboard with no roadmaps → "Create your first roadmap" CTA
  - [ ] Roadmap with no progress → highlight first step
  - [ ] Chat with no messages → "Ask me anything about [module name]"

- [ ] **Responsive Design Check**
  - [ ] Test at 375px (mobile), 768px (tablet), 1024px (desktop)
  - [ ] Fix any layout breaks
  - [ ] Sidebar collapses to hamburger menu on mobile
  - [ ] Cards stack vertically on mobile
  - [ ] Text inputs and buttons are touch-friendly (min 44px height)

- [ ] **Sidebar Navigation**
  - [ ] Add links: Dashboard, active roadmap(s) as sub-items, Settings
  - [ ] Highlight active route with accent color
  - [ ] Add logo/brand at top
  - [ ] Add logout button at bottom
  - [ ] Test navigation between all screens

- [ ] **Error States**
  - [ ] 404 page for invalid routes
  - [ ] Error boundary for React errors
  - [ ] Friendly error messages for API failures
  - [ ] Retry buttons where appropriate

### Day 14: Deploy + Smoke Test + Ship (~5 hrs)

- [ ] **Pre-Deployment Checklist**
  - [ ] Push all code to GitHub repository
  - [ ] Verify all environment variables are documented
  - [ ] Remove any console.logs or debug code
  - [ ] Run `npm run build` locally to check for build errors

- [ ] **Vercel Deployment**
  - [ ] Go to vercel.com → Import from Git
  - [ ] Select GitHub repository
  - [ ] Add all environment variables in Vercel Settings:
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    - `SUPABASE_SERVICE_ROLE_KEY`
    - `HUGGINGFACE_TOKEN`
    - `RESEND_API_KEY`
    - `GOOGLE_CLIENT_ID`
    - `GOOGLE_CLIENT_SECRET`
  - [ ] Deploy and wait for build to complete
  - [ ] Note production URL (e.g., `https://learnsync-ai.vercel.app`)

- [ ] **Update OAuth Redirect URIs**
  - [ ] Go to Supabase → Authentication → Providers → Google
  - [ ] Update redirect URI to `https://[your-vercel-url]/auth/callback`
  - [ ] Go to Google Cloud Console → OAuth 2.0 Client IDs
  - [ ] Add same redirect URI to authorized redirect URIs
  - [ ] Save changes

- [ ] **Smoke Test: Flow A (New User → First Roadmap)**
  - [ ] Sign up with email/password
  - [ ] Check email for verification link
  - [ ] Click verification link
  - [ ] Log in
  - [ ] Enter goal: "I want to build a web app"
  - [ ] Select skill level: Intermediate
  - [ ] Complete quiz (8-12 questions)
  - [ ] Wait for roadmap generation
  - [ ] Verify roadmap view loads with modules and steps

- [ ] **Smoke Test: Flow B (Lesson + Flashcard)**
  - [ ] Click first lesson step
  - [ ] Read through lesson pages
  - [ ] Click "Need help" on one page
  - [ ] Verify help explanation appears
  - [ ] Complete lesson
  - [ ] Verify step marked as completed on roadmap
  - [ ] Click flashcard step
  - [ ] Flip cards and rate them
  - [ ] Complete flashcard drill
  - [ ] Verify step marked as completed

- [ ] **Smoke Test: Flow C (Project Submission)**
  - [ ] Navigate to a project step
  - [ ] Read project brief
  - [ ] Paste sample code/text in submission box
  - [ ] Submit for review
  - [ ] Wait for AI feedback
  - [ ] Verify feedback displays correctly (3 sections + status)
  - [ ] If "Needs Work", resubmit
  - [ ] Verify attempt counter increments
  - [ ] Get "Pass" status
  - [ ] Verify step marked as completed

- [ ] **Smoke Test: Google OAuth**
  - [ ] Log out
  - [ ] Go to sign up page
  - [ ] Click "Sign in with Google"
  - [ ] Complete Google OAuth flow
  - [ ] Verify profile created in Supabase
  - [ ] Verify redirected to onboarding
  - [ ] Complete onboarding flow

- [ ] **Smoke Test: Chat Tutor**
  - [ ] Navigate to Q&A step
  - [ ] Send 3+ messages in chat
  - [ ] Verify AI responses appear
  - [ ] Verify context badge shows module name
  - [ ] Mark step as complete

- [ ] **Smoke Test: Account Deletion**
  - [ ] Go to Settings
  - [ ] Click "Delete Account"
  - [ ] Enter confirmation string: "DELETE MY ACCOUNT"
  - [ ] Confirm deletion
  - [ ] Verify redirect to landing page
  - [ ] Check Supabase: verify all user data is deleted (profiles, roadmaps, step_progress, project_submissions, ai_content_cache)

- [ ] **Performance Check**
  - [ ] Run Lighthouse audit on dashboard page
  - [ ] Verify LCP < 1.5s
  - [ ] Verify no console errors on page load
  - [ ] Test flashcard flip animation is smooth (60fps)

- [ ] **Final Verification**
  - [ ] All 10 screens are accessible and functional
  - [ ] All 8 core features work end-to-end
  - [ ] AI fallbacks trigger correctly (test by setting invalid HF token)
  - [ ] Rate limiting works (spam an endpoint)
  - [ ] Progress persists across page refreshes
  - [ ] Streak calculation works correctly

- [ ] **🚀 SHIP IT!**
  - [ ] Share production URL with initial testers
  - [ ] Monitor Vercel logs for errors
  - [ ] Monitor Supabase for database issues
  - [ ] Prepare for user feedback

---

## 📊 Success Criteria Checklist

### Technical Success Criteria
- [ ] Auth works end-to-end (email + Google OAuth)
- [ ] AI roadmap generation is reliable (tested with 10+ goals)
- [ ] All AI endpoints have working fallbacks
- [ ] Content caching works (lessons/flashcards cached in DB)
- [ ] Progress persists across sessions
- [ ] Rate limiting prevents abuse
- [ ] Project submission flow is complete (submit → review → resubmit)
- [ ] Account deletion cascades all data
- [ ] Performance: LCP < 1.5s, 60fps animations
- [ ] Deployed and accessible via HTTPS

### Feature Completeness
- [ ] ✅ Adaptive Onboarding Flow (goal → skill → quiz → roadmap)
- [ ] ✅ AI Roadmap & To-Do Generator (4-8 modules, 3-6 steps each)
- [ ] ✅ Interactive Lessons (click-through, "Need help" re-explanation)
- [ ] ✅ Flashcard Drill Mode (flip animation, self-rating, recycling)
- [ ] ✅ AI Chat Tutor (context-aware, max 20 messages)
- [ ] ✅ Project Assignments & AI Review (submit → feedback → pass/fail)
- [ ] ✅ Progress Dashboard (roadmaps, completion %, streak)
- [ ] ✅ Auth: Google OAuth + Email/Password

### Privacy & Security
- [ ] Passwords hashed with bcrypt
- [ ] No PII sent to AI APIs
- [ ] Auth tokens in HttpOnly cookies
- [ ] Email verification required
- [ ] Account deletion works
- [ ] HTTPS only
- [ ] Row-Level Security enabled on all tables

---

## 🎯 Out of Scope (MVP)
- ❌ Social features (likes, comments, sharing, leaderboards)
- ❌ Mobile apps (iOS/Android) — web-only
- ❌ File uploads for projects — text/code paste only
- ❌ User-created custom courses
- ❌ LMS integrations
- ❌ Image/video generation
- ❌ Persistent cross-session chat history
- ❌ Certificates or badges
- ❌ Payments or subscriptions
- ❌ Analytics dashboard for admins
- ❌ Dark/light mode toggle — dark mode only
- ❌ Offline mode or PWA

---

## 📝 Notes
- **Budget**: $0/month for first 1,000 users (all free tiers)
- **Timeline**: 14 days, 5-6 hours/day
- **Tech Stack**: Next.js 14, Supabase, Hugging Face, Vercel
- **AI Model**: Mistral-7B-Instruct-v0.3 (free tier)
- **Design**: Linear-inspired dark aesthetic
- **Priority**: Build speed > engineering elegance
