import { HfInference } from '@huggingface/inference'

// Initialize Hugging Face client (server-side only)
const hf = new HfInference(process.env.HUGGINGFACE_TOKEN)

// Model configuration
const MODEL = 'mistralai/Mistral-7B-Instruct-v0.3'
const DEFAULT_CONFIG = {
    temperature: 0.3,
    max_new_tokens: 2048,
}

/**
 * Call Hugging Face text generation with retry logic
 */
export async function generateText(
    prompt: string,
    config: Partial<typeof DEFAULT_CONFIG> = {}
): Promise<string> {
    const maxRetries = 2
    let lastError: Error | null = null

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            if (attempt > 0) {
                // Wait 2 seconds before retry
                await new Promise(resolve => setTimeout(resolve, 2000))
            }

            const response = await hf.textGeneration({
                model: MODEL,
                inputs: prompt,
                parameters: {
                    ...DEFAULT_CONFIG,
                    ...config,
                },
            })

            return response.generated_text
        } catch (error) {
            lastError = error as Error
            console.error(`HF API attempt ${attempt + 1} failed:`, error)
        }
    }

    throw lastError || new Error('HF API failed after retries')
}

/**
 * Parse JSON from AI response (handles markdown code blocks)
 */
export function parseAIJSON<T>(text: string): T {
    // Remove markdown code blocks if present
    let cleaned = text.trim()

    // Remove ```json and ``` markers
    cleaned = cleaned.replace(/^```json\s*/i, '')
    cleaned = cleaned.replace(/^```\s*/, '')
    cleaned = cleaned.replace(/\s*```$/, '')

    // Extract JSON if it's embedded in other text
    const jsonMatch = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/)
    if (jsonMatch) {
        cleaned = jsonMatch[0]
    }

    try {
        return JSON.parse(cleaned)
    } catch (error) {
        console.error('Failed to parse AI JSON:', cleaned)
        throw new Error('Invalid JSON response from AI')
    }
}

/**
 * Build a safe prompt with user content wrapped in delimiters
 */
export function buildPrompt(systemPrompt: string, userContent: Record<string, string>): string {
    let prompt = systemPrompt + '\n\n'

    for (const [key, value] of Object.entries(userContent)) {
        prompt += `<${key}>\n${value}\n</${key}>\n\n`
    }

    return prompt
}
