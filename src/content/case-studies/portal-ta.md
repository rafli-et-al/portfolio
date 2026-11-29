---
title: "Portal TA: Centralized SSO & Internal CMS Gateway"
systemCode: "SSO & RBAC Gateway"
tagline: "Centralized Single Sign-On (SSO), tokenized app launch routing, auto-provisioned RBAC, and protected file streaming."
organization: "PT Telkom Akses"
role: "Full-Stack Software Engineer"
period: "2024 - Present"
order: 3
featured: true
stack:
  - "PHP 8.2"
  - "Laravel 12"
  - "Spatie Permissions"
  - "PostgreSQL / MySQL"
  - "Secure File Streaming"
  - "OTP Authentication"
  - "Docker"
keyMetrics:
  - metric: "1-Click"
    label: "Tokenized App Launch"
    context: "Short-lived signed launch codes authenticating users across internal Telkom Akses apps."
  - metric: "OTP + SSO"
    label: "Centralized Identity"
    context: "Unified login, multi-factor OTP verification, and session issuance across sub-applications."
  - metric: "Role-Scoped"
    label: "File Streaming Proxy"
    context: "Permission-checked binary file proxy preventing direct URL hotlinking of internal SOPs."
summary: "Central authentication gateway, application launcher, and internal CMS connecting operational tools across PT Telkom Akses."
---

## Context

**Portal TA** is the central login gateway, app launcher, and internal content hub for PT Telkom Akses. It ties together operational apps, executive dashboards, and field tools, and also hosts internal SOPs, network guidelines, and company announcements.

## Problems to Solve

Each internal web app previously ran its own login screen and session store, so staff had to re-enter credentials every time they jumped from one tool to another. At the same time, internal SOPs and technical guidelines were shared through static storage URLs without role checks or access logging.

## System Design

<div class="not-prose my-10 font-mono text-xs border-y border-paper-border dark:border-paper-dark-border py-8 overflow-x-auto flex justify-center"><div class="min-w-[680px] flex flex-col items-center"><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">User / Browser Client</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[520px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Portal TA Gateway Layer</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Centralized SSO &amp; OTP Verification API</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Tokenized App Launch Router</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Spatie RBAC Auto-Provisioning Engine</li></ul></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-80 border-t-2 border-ink-900 dark:border-ink-100 flex justify-between"><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div></div><div class="w-80 flex justify-between -mt-1.5 mb-1"><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -ml-1"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mr-1"></div></div><div class="w-full flex justify-between gap-6"><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Inter-App Launcher</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; Lensa Pro Redirect</li><li>&rarr; Lensa Sales Redirect</li><li>&rarr; Corporate Dashboards</li></ul></div><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Protected CMS &amp; File Store</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; Role-Verified File Proxy</li><li>&rarr; Structured SOPs &amp; Artefacts</li><li>&rarr; Announcements &amp; Threads</li></ul></div></div></div></div>

### SSO & One-Time Launch Codes
I built centralized login and OTP verification endpoints in Portal TA, paired with a tokenized app launcher. When an employee clicks a linked tool, Portal TA issues a short-lived, single-use launch code. The target app exchanges that code server-to-server against Portal TA to open a local session without keeping long-lived session tokens in browser URLs:

```http
POST /api/sso/launch-token
Authorization: Bearer <portal_session_token>
Content-Type: application/json

{ "target_app": "lensa-pro" }
```

```json
{
  "launch_url": "https://apps.internal/lensa-pro/sso/callback?code=otc_9f3a...e12",
  "expires_in": 60,
  "single_use": true
}
```

### Auto-Provisioned RBAC & Protected File Proxy
I wired `spatie/laravel-permission` into user onboarding listeners so new accounts automatically receive baseline roles based on their organizational unit and job title, rather than waiting on manual admin setup.

For internal CMS modules (announcements, comment threads, and SOPs), I moved documents into private storage behind a permission-checking streaming endpoint (`SecureFileController`) so sensitive files cannot be hotlinked directly.

## Results

| Area | Before | After |
| :--- | :--- | :--- |
| Authentication | Separate login per app | Centralized SSO + OTP verification |
| Inter-app navigation | Manual URL entry and re-login | One-click launch with `60s` single-use code |
| Role assignment | Manual admin provisioning | Auto-provisioned Spatie RBAC from employee metadata |
| Document delivery | Direct static storage URLs | Permission-checked binary streaming proxy |
