import { DsContainer } from "@/shared/design";

// @akuri-page page=welcome route=/modules/welcome/pages/welcome layout=welcome view="VL1 — single file" function="FL0 — none"
export default function WelcomePage() {
  return (
    <DsContainer kind="page">
      <DsContainer kind="area" name="body">
        <DsContainer kind="section">
          <h1>Welcome</h1>
          <p>Akuri-OMA Next boilerplate — feature modules live under src/app/modules.</p>
        </DsContainer>
      </DsContainer>
    </DsContainer>
  );
}
