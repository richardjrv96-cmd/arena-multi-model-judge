import type { Model } from "./types";

/* ───────────────────────────────────────────────────────────────────────────
   MODEL REGISTRY: the one place to edit which models appear in Arena.

   To add a model:
     1. Find its exact id on https://openrouter.ai/models  (e.g. "openai/gpt-oss-120b").
     2. Add an entry below with that `slug`, a short `label`, a `provider`
        (drives the brand icon, see lib/types.ts Provider + components/ModelIcon),
        and a `tier` ("free" or "premium").
     3. Optionally set `defaultSelected` (pre-ticked for comparison) and/or
        `defaultJudge` (pre-ticked as a judge).

   "free" models carry the ":free" suffix. They are often busy, so each one has a
   `backup`: the paid version of the same model, which OpenRouter uses by itself
   when the free one can't answer. It costs a tiny fraction of a cent.
   "premium" models use the SAME OpenRouter API key and are billed per token.

   The pre-ticked models are paid on purpose. Free models come and go, and a
   first visit should always work. Together they cost under a tenth of a cent.

   Every id was checked against https://openrouter.ai/api/v1/models on 2026-12-29.
─────────────────────────────────────────────────────────────────────────── */

export const MODELS: Model[] = [
  // ── Free tier (no cost) ──────────────────────────────────────────────────
  {
    slug: "google/gemma-4-31b-it:free",
    backup: "google/gemma-4-31b-it",
    label: "Gemma 4 31B",
    provider: "google",
    tier: "free",
  },
  {
    slug: "google/gemma-4-26b-a4b-it:free",
    backup: "google/gemma-4-26b-a4b-it",
    label: "Gemma 4 26B",
    provider: "google",
    tier: "free",
  },
  {
    slug: "nvidia/nemotron-3.5-lightning:free",
    backup: "nvidia/nemotron-3.5-lightning",
    label: "Nemotron 3.5 Lightning",
    provider: "nvidia",
    tier: "free",
  },

  // ── Premium tier (same API key, billed per token) ────────────────────────
  {
    slug: "anthropic/claude-haiku-5.5",
    label: "Claude Haiku 5.5",
    provider: "anthropic",
    tier: "premium",
    defaultSelected: true,
  },
  {
    slug: "deepseek/deepseek-v4.1-flash",
    label: "DeepSeek V4.1 Flash",
    provider: "deepseek",
    tier: "premium",
    defaultSelected: true,
  },
  {
    slug: "mistralai/mistral-5-flash",
    label: "Mistral 5 Flash",
    provider: "mistral",
    tier: "premium",
    defaultSelected: true,
  },
  {
    slug: "openai/gpt-oss-120b",
    label: "GPT-OSS 120B",
    provider: "openai",
    tier: "premium",
    defaultJudge: true,
  },
  {
    slug: "qwen/qwen4-35b-a3b",
    label: "Qwen4 35B",
    provider: "qwen",
    tier: "premium",
  },
  {
    slug: "anthropic/claude-sonnet-5.6",
    label: "Claude Sonnet 5.6",
    provider: "anthropic",
    tier: "premium",
    defaultJudge: true,
  },
  {
    slug: "openai/gpt-6.2-sol",
    label: "GPT-6.2 Sol",
    provider: "openai",
    tier: "premium",
  },
  {
    slug: "google/gemini-4-hydrogen",
    label: "Gemini 4 Hydrogen",
    provider: "google",
    tier: "premium",
  },
  {
    slug: "x-ai/grok-4.7",
    label: "Grok 4.7",
    provider: "xai",
    tier: "premium",
  },
];

const BY_SLUG: Map<string, Model> = new Map(MODELS.map((m) => [m.slug, m]));

/** Look up a model by its OpenRouter slug. */
export function getModel(slug: string): Model | undefined {
  return BY_SLUG.get(slug);
}

/** Short label for a slug, falling back to the slug itself. */
export function modelLabel(slug: string): string {
  return BY_SLUG.get(slug)?.label ?? slug;
}

export const DEFAULT_SELECTED = MODELS.filter((m) => m.defaultSelected).map(
  (m) => m.slug,
);

export const DEFAULT_JUDGES = MODELS.filter((m) => m.defaultJudge).map(
  (m) => m.slug,
);

/** Max judges allowed in the blind panel. */
export const MAX_JUDGES = 3;

/** Longest question Arena accepts. It keeps one visitor from spending the whole budget. */
export const MAX_PROMPT_CHARS = 6000;
