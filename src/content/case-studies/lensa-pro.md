---
title: "Lensa Pro: Approval Workflows & Milestone Engine"
systemCode: "Approval Engine"
tagline: "Nationwide infrastructure milestone tracking, multi-tier approval workflows, and automated PDF document generation."
organization: "PT Telkom Akses"
role: "Full-Stack Software Engineer"
period: "2024 - Present"
order: 1
featured: true
stack:
  - "PHP 8.2"
  - "Laravel 11"
  - "Elasticsearch"
  - "FPDI / DomPDF"
  - "Maatwebsite Excel"
  - "Yajra DataTables"
  - "MySQL / Oracle"
  - "Tailwind CSS"
keyMetrics:
  - metric: "2.5s → <300ms"
    label: "Listing Query Latency"
    context: "Replaced N+1 project relation queries with eager loading across multi-region filters."
  - metric: "<100ms"
    label: "Indexed Search"
    context: "Kept Elasticsearch query performance under 100ms across nationwide project records."
  - metric: "Multi-Tier"
    label: "Approval State Machine"
    context: "Unified POW and milestone routing with owner checks and PM auto-approve rules."
summary: "Internal operations platform for managing fiber-optic deployment, maintenance work orders, progress reporting, and multi-stage Plan of Work (POW) approvals across Indonesia."
---

## Context

**Lensa Pro** is the main operations platform at PT Telkom Akses for tracking nationwide fiber-optic deployment, maintenance work orders, and technical handovers. Every project moves through multiple approval stages involving field supervisors, regional project admins, project managers (PM), external contractors, and headquarters divisions.

## What Was Broken

Plan of Work (POW) and milestone approvals were originally split across several separate controllers. Because each controller implemented its own checks, edge cases allowed records to skip intermediate regional sign-offs.

On top of that, API responses did not share a consistent shape across regional views, which caused recurring frontend parsing bugs. Heavy project listing endpoints also ran unoptimized relation lookups per row (N+1 queries), pushing multi-region filter requests past 2.5 seconds.

## How I Rebuilt It

<div class="not-prose my-10 font-mono text-xs border-y border-paper-border dark:border-paper-dark-border py-8 overflow-x-auto"><div class="min-w-[600px] flex flex-col items-center"><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">Regional / PM Client</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">Lensa Pro Workflow Controller</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[480px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Master Milestone &amp; Approval Engine</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Owner-Based Transition Guard &amp; PM Auto-Approve</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Standardized API Response Envelope</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Eager-Loaded Project Query Layer</li></ul></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-80 border-t-2 border-ink-900 dark:border-ink-100 flex justify-between"><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div></div><div class="w-80 flex justify-between -mt-1.5 mb-1"><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -ml-1"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mr-1"></div></div><div class="w-[640px] flex justify-between gap-6"><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Relational State</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; Transactional state commits</li><li>&rarr; Approval audit log</li></ul></div><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Enterprise Integrations</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; Elasticsearch search cluster</li><li>&rarr; SAP budget verification</li><li>&rarr; FPDI / DomPDF stamping</li></ul></div></div></div></div>

### Owner-Verified Approval Routing
I consolidated the scattered approval controllers into one service that checks both the current milestone state and the assigned project owner before allowing any status change. When a Project Manager submits or approves an eligible item, secondary approvals cascade inside the same database transaction so handoffs do not stall waiting for redundant clicks.

| Current State | Actor (Verified Owner) | Action | Next State |
| :--- | :--- | :--- | :--- |
| `draft` | Field Supervisor | Submit POW / Milestone | `pending_review` |
| `pending_review` | Project Admin | Approve / Request Revision | `pending_pm` / `revision` |
| `pending_pm` | Project Manager | Approve (with Auto-Cascade) | `approved` |
| `revision` | Field Supervisor | Resubmit Updated Plan | `pending_review` |

### Consistent API Envelopes & Query Tuning
I aligned approval and listing endpoints behind one response contract so web views and mobile clients parse payloads the same way:

```json
{
  "status": "success",
  "message": "Approval state updated",
  "data": {
    "project_id": 48219,
    "milestone_stage": "pow_plan",
    "approval_status": "approved",
    "auto_approved": true
  },
  "meta": {
    "approved_by_role": "pm",
    "timestamp": "2025-02-14T08:12:44+07:00"
  }
}
```

For the slow listing endpoints, I moved relation lookups and fallback aggregations off full-table queries and batched them onto the paginated result slice, while keeping Elasticsearch document syncing intact for sub-100ms multi-parameter filtering.

## Results

| Area | Before | After |
| :--- | :--- | :--- |
| Approval routing | Duplicated per-view controllers | Single owner-verified state machine with PM auto-approve |
| Listing query latency | 2.5s+ under multi-region filters (N+1 queries) | `<300ms` with batched eager loading |
| API payload contract | Mixed array/object shapes across views | Standardized `status / data / meta` envelope |
