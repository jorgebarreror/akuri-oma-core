/**
 * Integrator: landing.universal.integrator.ts
 * en: Single universal integrator — the composition root. Owns the canonical
 *     ds-container(kind=page)→(container)→(row)→(section) chain and places the dumb
 *     sibling sections. Exposes no business injection.
 * es: Integrador universal único; dueño de la cadena ds-container y de las secciones.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsContainerComponent } from '@shared/design';
import { LandingTopSection, LandingHeroSection, LandingFeaturesSection, LandingPlansSection, LandingContactSection, LandingFooterSection } from '../sections';

@Component({
  standalone: true,
  selector: '[landing-universal-integrator]',
  imports: [DsContainerComponent, LandingTopSection, LandingHeroSection, LandingFeaturesSection, LandingPlansSection, LandingContactSection, LandingFooterSection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col h-full w-full' },
  template: `
  <ds-container kind="page">
    <ds-container kind="container" name="body">
      <ds-container kind="row">
        <ds-container kind="section" name="top">
          <div app-landing-top-section></div>
        </ds-container>
        <ds-container kind="section" name="hero">
          <div app-landing-hero-section></div>
        </ds-container>
        <ds-container kind="section" name="features">
          <div app-landing-features-section></div>
        </ds-container>
        <ds-container kind="section" name="plans">
          <div app-landing-plans-section></div>
        </ds-container>
        <ds-container kind="section" name="contact">
          <div app-landing-contact-section></div>
        </ds-container>
        <ds-container kind="section" name="footer">
          <div app-landing-footer-section></div>
        </ds-container>
      </ds-container>
    </ds-container>
  </ds-container>
`,
})
export class LandingUniversalIntegrator {}
