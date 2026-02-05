import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/app/components/RootLayout";
import { HomePage } from "@/app/pages/HomePage";
import { MethodologyPage } from "@/app/pages/MethodologyPage";
import { PhilosophyPage } from "@/app/pages/PhilosophyPage";
import { RedirectToPhilosophy } from "@/app/components/RedirectToPhilosophy";
import { TermsOfServicePage } from "@/app/pages/TermsOfServicePage";
import { PrivacyPolicyPage } from "@/app/pages/PrivacyPolicyPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "methodology", Component: MethodologyPage },
      { path: "philosophy", Component: PhilosophyPage },
      { path: "terms-of-service", Component: TermsOfServicePage },
      { path: "privacy-policy", Component: PrivacyPolicyPage },
      // Redirect old manifesto route to philosophy
      { path: "manifesto", Component: RedirectToPhilosophy },
    ],
  },
]);