import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "@/app/components/RootLayout";
import { HomePage } from "@/app/pages/HomePage";
import { OurApproachPage } from "@/app/pages/OurApproachPage";
import { HowItWorksPage } from "@/app/pages/HowItWorksPage";
import { PhilosophyQuizPage } from "@/app/pages/PhilosophyQuizPage";
import { AboutPage } from "@/app/pages/AboutPage";
import { InsightsPage } from "@/app/pages/InsightsPage";
import { TermsOfServicePage } from "@/app/pages/TermsOfServicePage";
import { PrivacyPolicyPage } from "@/app/pages/PrivacyPolicyPage";
import { TheSciencePage } from "@/app/pages/TheSciencePage";
import { DownloadPage } from "@/app/pages/DownloadPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "our-approach", Component: OurApproachPage },
      { path: "how-it-works", Component: HowItWorksPage },
      { path: "the-science", Component: TheSciencePage },
      { path: "quiz", Component: PhilosophyQuizPage },
      { path: "about", Component: AboutPage },
      { path: "insights", Component: InsightsPage },
      { path: "terms-of-service", Component: TermsOfServicePage },
      { path: "privacy-policy", Component: PrivacyPolicyPage },
      { path: "download", Component: DownloadPage },
      // Redirects for old routes
      { path: "methodology", element: <Navigate to="/our-approach" replace /> },
      { path: "philosophy", element: <Navigate to="/our-approach" replace /> },
      { path: "manifesto", element: <Navigate to="/our-approach" replace /> },
    ],
  },
]);
