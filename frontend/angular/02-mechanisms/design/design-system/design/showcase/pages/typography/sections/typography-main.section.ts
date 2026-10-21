import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
/**
 * TypographyMainSection — dumb section (OMA sections/).
 * Two type scales from the design-system typography tokens (Montserrat, variable wght 100–900):
 *   - DISPLAY (auxiliary LARGE family, used sparingly): display-1 (32px) → display-4 (20px)
 *   - STANDARD (document hierarchy, max 18px): heading-1 (18px) → body (12px) → caption (10px)
 * Plus the font family previews.
 */
@Component({
  selector: '[typography-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="display" [title]="'SHOWCASE_TYPOGRAPHY.DISPLAY_TITLE' | transloco">
      <div class="flex flex-col gap-5 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-display-1); line-height: var(--ds-text-display-1-line);">Display 1 · Hero</span>
          <code class="text-xs text-gray-400">display-1 · 32px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-display-2); line-height: var(--ds-text-display-2-line);">Display 2 · Campaign</span>
          <code class="text-xs text-gray-400">display-2 · 28px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-display-3); line-height: var(--ds-text-display-3-line);">Display 3 · Landing</span>
          <code class="text-xs text-gray-400">display-3 · 24px</code>
        </div>
        <div class="flex items-baseline justify-between">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-display-4); line-height: var(--ds-text-display-4-line);">Display 4 · Emphasis</span>
          <code class="text-xs text-gray-400">display-4 · 20px</code>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="standard" [title]="'SHOWCASE_TYPOGRAPHY.STANDARD_TITLE' | transloco">
      <div class="flex flex-col gap-5 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-heading-1); line-height: var(--ds-text-heading-1-line);">Page title</span>
          <code class="text-xs text-gray-400">heading-1 · 18px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-heading-2); line-height: var(--ds-text-heading-2-line);">Section / modal title</span>
          <code class="text-xs text-gray-400">heading-2 · 16px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-heading-3); line-height: var(--ds-text-heading-3-line);">Sub-section title</span>
          <code class="text-xs text-gray-400">heading-3 · 15px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-heading-4); line-height: var(--ds-text-heading-4-line);">Card title</span>
          <code class="text-xs text-gray-400">heading-4 · 14px</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="font-medium text-gray-900 dark:text-white" style="font-size: var(--ds-text-body); line-height: var(--ds-text-body-line);">Strong body</span>
          <code class="text-xs text-gray-400">body · 12px medium</code>
        </div>
        <div class="flex items-baseline justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span class="text-gray-900 dark:text-gray-300" style="font-size: var(--ds-text-body); line-height: var(--ds-text-body-line);">Body text: invoices are queried live from SAP, no cache.</span>
          <code class="text-xs text-gray-400">body · 12px</code>
        </div>
        <div class="flex items-baseline justify-between">
          <span class="text-gray-700 dark:text-gray-300" style="font-size: var(--ds-text-caption); line-height: var(--ds-text-caption-line);">Metadata, captions · RFC, folio, timestamps</span>
          <code class="text-xs text-gray-400">caption · 10px</code>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="combos" [title]="'SHOWCASE_TYPOGRAPHY.COMBOS_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="flex flex-col gap-1.5">
          <h2 class="font-semibold text-gray-900 dark:text-white" style="font-size: var(--ds-text-heading-2); line-height: var(--ds-text-heading-2-line);">Synchronized with SAP</h2>
          <p class="text-gray-700 dark:text-gray-300" style="font-size: var(--ds-text-small); line-height: var(--ds-text-small-line); text-transform: uppercase; letter-spacing: 0.05em;">MODULE · INVENTORY · LIVE</p>
          <p class="text-gray-900 dark:text-gray-300" style="font-size: var(--ds-text-body); line-height: var(--ds-text-body-line);">Invoices are queried live from SAP, no cache. Every stock movement, purchase order and warehouse transfer reflects on-screen within seconds of being committed upstream.</p>
          <p class="text-gray-900 dark:text-gray-300" style="font-size: var(--ds-text-body); line-height: var(--ds-text-body-line);">Use this layout for any section header that needs a short kicker line, a bold title and one or two supporting paragraphs — the standard editorial combo.</p>
          <p class="text-gray-700 dark:text-gray-300" style="font-size: var(--ds-text-caption); line-height: var(--ds-text-caption-line);">Last sync 09:41:22 · RFC NAZ990101AB1</p>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="families" [title]="'SHOWCASE_TYPOGRAPHY.FAMILIES_TITLE' | transloco">
      <div class="grid gap-6 rounded-2xl border border-brand-300 bg-white p-6 md:grid-cols-2 dark:border-brand-800 dark:bg-gray-900">
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Montserrat · body / sans</p>
          <p class="text-base text-gray-800" style="font-family: var(--ds-font-sans)">Body text, labels, inputs, buttons. The quick fox jumps over the lazy dog.</p>
          <p class="mt-1 text-xs text-gray-500" style="font-family: var(--ds-font-sans)">--ds-font-sans (variable wght 100–900)</p>
        </div>
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Montserrat · display / brand</p>
          <p class="text-xl font-semibold text-gray-800" style="font-family: var(--ds-font-brand)">Headlines, hero, brand titles</p>
          <p class="mt-1 text-xs text-gray-500" style="font-family: var(--ds-font-mono)">--ds-font-brand</p>
        </div>
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Mono · code</p>
          <p class="text-sm text-gray-800" style="font-family: var(--ds-font-mono)">const rfc = 'NAZ990101AB1'</p>
          <p class="mt-1 text-xs text-gray-500" style="font-family: var(--ds-font-mono)">--ds-font-mono</p>
        </div>
      </div>
    </ds-container>
  `,
})
export class TypographyMainSection {}