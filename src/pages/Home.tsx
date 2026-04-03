import { usePageTitle } from '../hooks/usePageTitle'
import { HeroSection } from '../sections/HeroSection'
import { ProblemSolutionSection } from '../sections/ProblemSolutionSection'
import { EinsatzbereicheSection } from '../sections/EinsatzbereicheSection'
import { CompanyBenefitsSection } from '../sections/CompanyBenefitsSection'
import { StudentBenefitsSection } from '../sections/StudentBenefitsSection'
import { HowItWorksSection } from '../sections/HowItWorksSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { FinalCtaSection } from '../sections/FinalCtaSection'
import { FaqSection } from '../sections/FaqSection'

export function Home() {
  usePageTitle('Novaro Group UG')
  return (
    <>
      <HeroSection />
      <ProblemSolutionSection />
      <EinsatzbereicheSection />
      <CompanyBenefitsSection />
      <StudentBenefitsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FinalCtaSection />
      <FaqSection />
    </>
  )
}
