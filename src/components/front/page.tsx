import { FaqBand } from "@/components/home/faq";
import { AheadBand } from "./ahead";
import { ChangesBand } from "./changes";
import { CompaniesBand } from "./companies";
import { FollowBar } from "./follow";
import { FrontHero } from "./hero";
import { OneModelBand } from "./one-model";
import { ReasonsBand } from "./reasons";
import { FrontState } from "./state";
import { WhatIfBand } from "./whatif";
import "@/styles/front.css";

// The homepage: a small working model of the product. The visitor picks one line of a group
// statement and the page follows that figure through the questions a board asks about it.
// See README.md in this folder.

export function FrontPage() {
  return (
    <FrontState>
      <FrontHero />
      <div className="fr-model">
        <CompaniesBand />
        <ReasonsBand />
        <AheadBand />
        <WhatIfBand />
        <ChangesBand />
        <FollowBar />
      </div>
      <OneModelBand />
      <FaqBand tone="light" />
    </FrontState>
  );
}
