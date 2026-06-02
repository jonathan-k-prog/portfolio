# Page Vitrine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished French one-page portfolio homepage for a software designer profile.

**Architecture:** Keep the implementation as a static App Router page in `app/page.tsx`. Use Tailwind CSS utilities for layout and visual style, and update `app/layout.tsx` metadata for the portfolio.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.

---

### Task 1: Portfolio Page

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

- [ ] Replace the default starter page with a structured portfolio page.
- [ ] Add sections for hero, competences, technologies, formation, projects, and contact.
- [ ] Use placeholder links for Home App and contact targets.
- [ ] Update metadata title and description.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
