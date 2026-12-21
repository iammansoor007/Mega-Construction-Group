import type { CopyBlock } from "../pageCopy";

// Depth pass 2 (Dec 2026): extra sections and FAQs for batch 1 pages, keyed by page path. Merged in pageCopy.ts.
export const addBatch1a: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/concrete-services/sidewalk-violation-removal": {
    blocks: [
      {
        h2: "Check whether every marked defect is really yours",
        paragraphs: [
          "Lay the inspection sketch next to your front walk and count. Owners are sometimes surprised by what turns up. A raised lip may sit right around a Con Edison plate, a water valve box or a phone company manhole. Hardware like that generally belongs to the utility, and so does a narrow ring of pavement around it, so ask DOT about those marks before paying anyone to touch them.",
          "Other things worth checking: flags you already had fixed before the inspection date, a defect drawn on the neighbor's frontage, or roots from a City tree. Raise questions with DOT early. Arguing about a flag after it has been broken out is pointless.",
        ],
      },
      {
        h2: "Selling or refinancing with an open notice",
        paragraphs: [
          "Because the notice sits on the property record, a title search for a sale or a new mortgage usually finds it. In many deals the buyer's attorney asks for one of two things: proof the violation was dismissed, or money kept in escrow until the dismissal arrives. A holdback is often set well above what the repair would cost, so sellers tend to come out ahead by fixing the flags first.",
          "If the closing date is near, tell us when you send the notice. The permit, the pour and the curing time do not shrink because a contract was signed, and the dismissal paperwork comes from DOT, not from us.",
        ],
      },
      {
        h2: "Only the marked flags, or the whole frontage?",
        paragraphs: [
          "The notice lists what DOT wants corrected, and that is the minimum. Some owners stop there. Others add flags that are cracked but were not cited, because the next inspection may catch them and a second mobilization costs more than doing them now.",
          "Appearance is the other reason. Fresh concrete is lighter than a forty-year-old walk, and three new squares in a row of old ones can look like a patch for a few years. We price the cited flags on their own and show any extra flags as a separate line, so the choice stays yours.",
        ],
      },
      {
        h2: "What the dismissal inspection looks at",
        list: [
          { label: "The cited defects are gone.", text: "Each marked flag on the sketch has been replaced or corrected." },
          { label: "Joints line up.", text: "New concrete meets the neighbor's walk, the curb and any hardware without a step someone could catch a toe on." },
          { label: "Pitch toward the street.", text: "Water should run off to the gutter, not pond against the house line." },
          { label: "Finish and cleanup.", text: "A broom finish, tooled joints, forms pulled and debris hauled away." },
          { label: "Permit on record.", text: "The work has to match a DOT permit issued for this address." },
        ],
      },
      {
        h2: "Between the notice and the pour",
        paragraphs: [
          "A trip hazard does not wait politely for the contractor. Until the work is done, mark a raised edge with bright paint, keep the area shoveled and salted in winter, and tell tenants or family where it is. Skip the bag of cold asphalt from the hardware store. A blacktop patch on a concrete walk can be written up on its own, and it has to be dug out before the new flag goes in anyway.",
          "File the notice, your estimate and the permit in one folder. If anyone later asks what you did about the sidewalk, it is all there.",
        ],
      },
    ],
    faqs: [
      { question: "One of the marked spots is around a utility cover. Do I fix it?", answer: "Maybe not. Covers and the pavement right around them are generally the utility's to maintain. Ask DOT how that mark should be handled before you pay for it." },
      { question: "Can I sell my house with an open sidewalk violation?", answer: "Yes, but expect the buyer's side to ask for a dismissal or an escrow holdback. Starting the repair early usually costs less than the holdback." },
      { question: "Does someone need to stay home during the sidewalk work?", answer: "No. We need the frontage clear of cars and trash cans, and a way for you to reach your door that day. Wet concrete stays taped off until it can take foot traffic." },
      { question: "Should I replace flags that were not marked?", answer: "Not required. It can make sense for cracked flags likely to be cited later, or for a more even look. They are priced as a separate line." },
    ],
  },

  "/services/concrete-services/dob-violation-removal": {
    blocks: [
      {
        h2: "Where the violation came from",
        paragraphs: [
          "Most DOB violations start one of three ways: a complaint to 311, an inspector already at the building for something else, or a report the owner had to file, such as a facade inspection. The complaint record on the DOB lookup often tells you what the inspector came to see, which helps when the violation text is written in code-section language.",
          "Knowing the source matters for the repair. A complaint about a rear deck means an inspector stood in the yard. A facade report means an engineer already documented the conditions, often with photos and a location for each one, and the correction should follow that report line by line.",
        ],
      },
      {
        h2: "Take it out or make it legal?",
        paragraphs: [
          "Unpermitted decks, sheds, rear extensions and finished cellars all raise the same choice. Removing the work is usually faster and cheaper, and the record can close once removal is shown. Legalizing it keeps the space but needs drawings, a filing from a design professional, inspections, and sometimes changes to bring the work up to code.",
          "Before deciding, ask your architect one question: could this work ever be approved where it stands? Zoning, fire separation, ceiling height and exits rule out some spaces no matter how well they are built. If the answer is no, money spent on legalization is wasted. We price both routes when both are possible.",
        ],
      },
      {
        h2: "Repairs that need a neighbor's cooperation",
        paragraphs: [
          "A cracked parapet on a shared party wall, a rear wall that can only be reached from the next yard, or a chimney flashed into the neighbor's roof: plenty of violations cannot be fixed from your own property. Ask early, in writing, and offer a simple access agreement that covers protection, insurance, dates and cleanup.",
          "If the answer is no, New York has a court process that can grant a license to enter adjoining property for repairs, generally known by its statute number, RPAPL 881. That is a matter for your attorney and it takes time, so start the conversation the week the violation arrives.",
        ],
      },
      {
        h2: "Co-ops, condos and who answers the notice",
        paragraphs: [
          "At a co-op or condominium the violation is issued against the building, but the cause may sit inside one apartment. A facade or roof condition is usually the corporation's or the association's to fix. An illegal alteration inside a unit, like a moved wall or an added bathroom without a permit, often ends up as the unit owner's responsibility under the governing documents. The board, its agent and counsel decide who pays; we price the work for whoever hires us.",
        ],
      },
      {
        h2: "An open violation and your next project",
        paragraphs: [
          "Owners often find out about an old violation only when they try to do something new. A bank orders a search before a refinance. Someone on the buyer side starts asking questions. An architect files for a kitchen job and the record shows items from a previous owner. Open items can slow down new permits and sign-offs, so it pays to correct them before the next filing rather than in the middle of it.",
          "If you are planning a renovation, send the violation numbers with the plans. Sometimes the correction can be folded into the same scope and the same crew visit.",
        ],
      },
    ],
    faqs: [
      { question: "Will DOB tell me who complained?", answer: "Complaint records generally describe the condition, not the caller. The record still helps, because it shows what the inspector was sent to look at." },
      { question: "Is it cheaper to remove illegal work than to legalize it?", answer: "Usually, though not always. If the space could be approved and you need it, legalizing may be worth the design and filing costs. We price both where both are possible." },
      { question: "My neighbor will not let us onto their roof. What now?", answer: "Put the request in writing with an access agreement. If they still refuse, talk to an attorney about a court-ordered license under RPAPL 881." },
      { question: "Can the correction be part of a renovation I am already planning?", answer: "Often, yes. Send the violation numbers with your plans so the architect and we can fold the correction into the same scope." },
    ],
  },

  "/brownstone-restoration": {
    blocks: [
      {
        h2: "Replacing a stone instead of rebuilding its face",
        paragraphs: [
          "Some damage is too deep for mortar. A window sill that has split clean through, a corner block that has lost several inches, or a newel post that has cracked off at its base are candidates for genuine stone. For a partial loss, a mason cuts a neat pocket in the old block and sets a new piece into it, pinned and bedded. Masons call that a dutchman.",
          "New brownstone is quarried again today, though in limited supply, and other sandstones are sometimes chosen for a close color. Real stone costs more than a tinted repair and takes longer to cut, so it is usually kept for structural pieces and places where the shape has to carry weight.",
        ],
      },
      {
        h2: "Railings, gates and the iron in your stoop",
        paragraphs: [
          "Look at where the iron enters the stoop. Rust is far bulkier than the iron it eats, so a railing post corroding inside its socket swells and cracks the surrounding brownstone. That is the cause behind many cracked stoop cheeks and broken newel caps.",
          "The real repair: pull the post, cut away the rusted part, set it back in a proper grout or with a sleeve, and slope the top of the joint so rain runs off. Repairing the stone without doing this brings the crack back within a few winters.",
        ],
      },
      {
        h2: "Cornices, hoods and water from above",
        paragraphs: [
          "Many brownstone fronts end in a wood or pressed-metal cornice, not stone. When its paint fails, water gets into the wood, and the stone under it stains and spalls. Brownstone hoods over windows and doors have the same weak spot on top, where a flat ledge holds snow. A small metal or lead flashing over a restored hood keeps that water off and costs little next to the stone work.",
        ],
      },
      {
        h2: "When stone work can and cannot happen",
        table: {
          headers: ["Season", "What usually happens"],
          rows: [
            ["Late winter", "Inspection, photos, sample colors, and paperwork such as a Landmarks application."],
            ["Spring", "Scaffold goes up after the overnight lows climb past freezing; cutting back and base coats."],
            ["Summer", "Finish coats, with shading and misting so mortar does not dry too fast in the sun."],
            ["Fall", "Last finish work, timed so new repairs cure before the first hard frost."],
            ["Deep winter", "Mortar and stone repairs generally stop; emergency make-safe work only."],
          ],
        },
      },
      {
        h2: "Getting a Landmarks application ready",
        paragraphs: [
          "Most small brownstone repairs in a historic district go through Commission staff without a public hearing, but staff still want to understand the work. That usually means current photos of the whole front and close-ups of each problem area, a written description of the method, and information on the materials, often with a sample of the tinted mortar. Starting this in winter means the approval can be in hand when the weather opens up.",
        ],
      },
      {
        h2: "Looking after a restored front",
        list: [
          { label: "Keep water moving.", text: "Clean out the gutter and downspout each autumn. An overflowing gutter soaks the same stretch of stone every storm." },
          { label: "Go easy on the stoop in winter.", text: "Shovel with a plastic blade and pick a de-icer that is gentler on masonry than rock salt." },
          { label: "No pressure washing.", text: "High pressure scours soft stone. A brownstone front is cleaned at low pressure with products made for it." },
          { label: "Watch the small cracks.", text: "A hairline crack at a sill or hood is cheap to seal now and expensive after a few freezes." },
          { label: "Walk the front once a year.", text: "Photos from the same spots each spring make changes easy to spot." },
        ],
      },
    ],
    faqs: [
      { question: "What does a dutchman mean in stone work?", answer: "A mason cuts out a damaged section of stone and fits a matching insert into the pocket, pinned and bedded so it reads as part of the original block." },
      { question: "Why is my stoop cracking around the railing posts?", answer: "Usually rusting iron. The rust expands inside the stone and splits it. Clean and reset the post first; patching only the crack will not last." },
      { question: "Can I pressure wash my brownstone?", answer: "No. High pressure damages the soft stone. Cleaning should be low pressure with products made for sandstone." },
      { question: "When should I start planning facade work?", answer: "In winter. Inspection, color samples and any Landmarks application can be done while it is too cold for stone work." },
    ],
  },
};
