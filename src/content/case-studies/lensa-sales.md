---
title: "Lensa Sales: Project Initiation CRM & Livewire UI"
systemCode: "Construction CRM"
tagline: "Commercial work order initiation, Repository-Service refactoring, batch CSV validation, and Livewire margin calculators."
organization: "PT Telkom Akses"
role: "Full-Stack Software Engineer"
period: "2024 - Present"
order: 2
featured: true
stack:
  - "PHP 8.2"
  - "Laravel"
  - "Repository-Service Pattern"
  - "Livewire"
  - "MySQL"
  - "Vite"
  - "Tailwind CSS"
keyMetrics:
  - metric: "10,000+ rows"
    label: "Pre-Validated Batches"
    context: "Dry-run CSV/Excel validation catching delimiter errors and duplicate designators before commit."
  - metric: "3 Core Modules"
    label: "Repository-Service"
    context: "Decoupled WO Recap, Letter Order, and PO logic from HTTP controllers for testability."
  - metric: "Livewire"
    label: "Real-Time Margin UI"
    context: "Replaced static post-submit forms with reactive commercial margin calculations."
summary: "Internal construction CRM for commercial project intake, work order pipelines, bulk spreadsheet imports, and live margin calculations."
---

## Context

**Lensa Sales** is the commercial intake CRM used at PT Telkom Akses before field construction starts. Account teams use it to register Letter Orders (LO), Purchase Orders (PO), and Work Order (WO) recaps, import site and material spreadsheets, and calculate project margins.

## The Bottlenecks

Commercial contracts often arrive as spreadsheets with thousands of site coordinates, material designators, and unit prices. The old importer wrote rows sequentially without checking the file up front, so a bad delimiter or duplicate designator halfway down a sheet would abort mid-import and leave partial contract records in MySQL.

At the same time, database queries, validation rules, and margin formulas were mixed directly inside HTTP controllers. Whenever PO or Letter Order workflows needed the same rules as WO Recap, the code had to be copied across controllers.

## Architecture & Implementation

<div class="not-prose my-10 font-mono text-xs border-y border-paper-border dark:border-paper-dark-border py-8 overflow-x-auto flex justify-center"><div class="min-w-[500px] flex flex-col items-center"><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">Regional Sub-Branch Client</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">Lensa Sales HTTP &amp; Livewire Layer</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[500px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Service &amp; Business Logic Layer</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Batch CSV Pre-Flight Validator</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Margin &amp; Profitability Calculator</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Work Order (WO) Transformation Service</li></ul></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[500px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Repository &amp; Data Access Layer</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Order &amp; Designator Repositories</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Scoped Queries &amp; Batch Upserts</li></ul></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">MySQL Database</div></div></div>

### Repository-Service Refactoring
I pulled persistence queries into Repository interfaces and moved commercial validation and pricing rules into Service classes. WO Recap, Letter Order, and PO modules now call the same services instead of maintaining separate copies of the business logic.

### Two-Phase Batch CSV Imports
For spreadsheet uploads, I added a dry-run validation pass that checks delimiters, required columns, and duplicate composite designator keys before opening a write transaction. If any row fails, the upload stops and returns the exact row errors instead of leaving half-written records behind:

```php
interface DesignatorImportRepositoryInterface
{
    public function findExistingKeys(int $orderId, array $designatorCodes): array;
    public function bulkInsert(int $orderId, array $validatedRows): int;
}

class DesignatorImportService
{
    public function import(int $orderId, array $rows): ImportResult
    {
        $errors = $this->validateDelimitersAndDuplicates($orderId, $rows);

        if ($errors !== []) {
            return ImportResult::rejected($errors);
        }

        return DB::transaction(fn () => ImportResult::committed(
            $this->repository->bulkInsert($orderId, $rows)
        ));
    }
}
```

### Livewire Margin Calculator
I replaced the static server-rendered margin forms with **Laravel Livewire** components so account managers see margin percentages and cost totals update immediately as line items change, without waiting on a full page submit.

## Results

| Area | Before | After |
| :--- | :--- | :--- |
| Code structure | Coupled controllers across WO, LO, and PO | Repository-Service separation across all 3 modules |
| Bulk CSV imports | Partial commits on mid-file errors | All-or-nothing pre-validated batches (`10,000+` rows) |
| Margin modeling | Static post-submit recalculation | Livewire reactive margin breakdown |
