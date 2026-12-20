import { OpeningScene } from "../components/company/OpeningScene";
import { CapabilitiesScene } from "../components/company/CapabilitiesScene";
import { WorkScene } from "../components/company/WorkScene";
import { ProcessScene } from "../components/company/ProcessScene";
import { FoundersScene } from "../components/company/FoundersScene";
import { FaqScene } from "../components/company/FaqScene";
import { ContactScene } from "../components/company/ContactScene";
import { usePageSeo } from "../hooks/usePageSeo";

export function CompanyPage() {
  usePageSeo("/");

  return (
    <>
      <OpeningScene />
      <CapabilitiesScene />
      <WorkScene />
      <ProcessScene />
      <FoundersScene />
      <FaqScene />
      <ContactScene />
    </>
  );
}
