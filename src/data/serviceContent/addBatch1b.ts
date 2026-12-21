import type { CopyBlock } from "../pageCopy";

// Depth pass 2 (Dec 2026): extra sections and FAQs for batch 1 pages, keyed by page path. Merged in pageCopy.ts.
export const addBatch1b: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/masonry-work/brick-grinding-pointing": {
    blocks: [
      {
        h2: "Joints that take sealant instead of mortar",
        paragraphs: [
          "Not every gap in a brick wall gets packed with mortar. Where brick meets a window frame, a door buck or a metal coping, the two materials move by different amounts as the seasons change. Hard mortar jammed against an aluminum frame cracks along the line within a year or two. Those perimeters get a foam backer rod and a flexible sealant.",
          "Newer buildings add another trap. Many postwar walls have vertical soft joints, often near corners or every so many feet along a long elevation, that let the brick expand in summer. A careless crew points them full. Then the wall has nowhere to grow, and the brick cracks or pops near the joint. We mark those joints before grinding starts so nobody fills them by habit.",
        ],
      },
      {
        h2: "When fresh mortar will not stop the leak",
        paragraphs: [
          "Owners often call about a wet ceiling on the top floor and ask for pointing. Sometimes that is the answer. Just as often the water is coming in somewhere a trowel cannot reach.",
        ],
        list: [
          { label: "Coping stones on the parapet.", text: "Open joints between the caps let rain straight down into the core of the wall." },
          { label: "Roof-to-wall flashing.", text: "Old counterflashing that has pulled out of its slot sends water behind the roofing." },
          { label: "Window sills.", text: "A cracked stone sill, or one with no drip groove, feeds the wall below it every storm." },
          { label: "Rusting steel lintels.", text: "Water follows the steel into the wall, and the rust lifts the brick above." },
          { label: "Chimney crowns.", text: "A cracked cement wash on top of a chimney acts like a funnel." },
        ],
      },
      {
        h2: "Mortar letters you will see on an estimate",
        paragraphs: [
          "Mortar is sold in types named by letter, from the strongest to the weakest. Higher strength is not better on an old wall. The mix should be weaker than the brick it sits between, so the joint cracks before the brick does.",
        ],
        table: {
          headers: ["Mortar", "Character", "Where it generally fits"],
          rows: [
            ["Type S", "Strong, dense, lower lime content", "Below grade, retaining walls, paving; rarely right for prewar face brick"],
            ["Type N", "Medium strength, a common all-round mix", "Above-grade walls on many postwar buildings"],
            ["Type O", "Softer, higher lime content", "Repointing soft older brick in walls that are not heavily exposed"],
            ["Lime mortar (putty or NHL)", "Softest, breathes, slow to harden", "Nineteenth and early twentieth century walls and landmark work"],
          ],
        },
      },
      {
        h2: "Living in the building while the crew grinds",
        paragraphs: [
          "Grinding is loud and it throws fine dust. On the day a wall is cut out, keep the windows on that side shut. We tape plastic over them from outside, but an open sash still pulls dust in. Window air conditioners on that wall should come out, or we wrap them, because grit gets into the coils.",
          "Federal safety rules on silica dust generally call for grinders fitted with a shroud and a vacuum, plus respirators for the operator, so expect a vacuum hose trailing behind every grinder. Move cars parked under the work, and bring in potted plants from the sills. Pointing itself is quiet. Once the joints are cut, the next days are mostly trowels and brushes.",
        ],
      },
      {
        h2: "Why the last pointing job failed so fast",
        paragraphs: [
          "If a wall was repointed eight or ten years ago and is already shedding mortar, the cause is usually visible from a ladder. The old mortar was barely scratched out and a thin skin of new mix was spread over it. That skin has nothing to grip, so it peels off in strips. Another giveaway is mortar smeared across the brick faces, which tells you the joints were filled fast and wiped, not packed and tooled.",
          "Weather does the rest. Mortar laid on a hot, windy afternoon and left to dry out in hours never gains its strength. Mortar laid before a hard frost can crumble by spring. A wall repointed properly should not need it again for a long time, which is why the cut depth and the curing matter more than the color.",
        ],
      },
    ],
    faqs: [
      { question: "What about the ivy on my wall?", answer: "Ivy has to come off before pointing, because nobody can cut or fill joints under it. Cut the stems at the ground and let the vine dry out for a few weeks; dead ivy pulls away with less damage to soft joints. The small rootlets left on the brick are brushed off during the job." },
      { question: "Is pointing the same as parging?", answer: "No. Pointing replaces mortar in the joints only, so the brick stays visible. Parging is a thin coat of cement mix spread over a whole surface, usually a foundation or a cellar wall, and it hides the masonry underneath." },
      { question: "Do I have to be home while you work?", answer: "Usually not for work done from outside. We do need roof access if the parapet is in the scope, a water spigot, and someone to confirm that windows are closed and air conditioners are handled on the day that wall is ground." },
      { question: "Can you point a wall that faces my neighbor's yard?", answer: "Often, with the neighbor's permission to set a ladder or staging on their side. In some cases a license agreement or a court order comes into it. We can tell you what access the wall needs after the inspection." },
    ],
  },

  "/services/masonry-work/patios": {
    blocks: [
      {
        h2: "Dry-laid or set in mortar",
        paragraphs: [
          "Plenty of old Brooklyn and Manhattan yards have bluestone glued onto a concrete slab with a mortar bed. Newer patios are usually dry-laid: stone or pavers resting on compacted gravel and a thin setting bed, with sand in the joints. Both can work. They behave very differently through a New York winter.",
        ],
        table: {
          headers: ["", "Dry-laid on gravel", "Mortar-set on a slab"],
          rows: [
            ["What sits underneath", "Compacted crushed stone and a setting bed", "A reinforced concrete slab pitched to drain"],
            ["Frost and settling", "Flexes; single pieces can be reset", "Rigid; slab cracks show through the joints"],
            ["Joints", "Sand that needs topping up", "Mortar or grout that can crack and need repointing"],
            ["Repairs", "Lift a few pieces and relay them", "Chip out stone and bed, then reset"],
            ["Look", "Slightly softer edges, a garden feel", "Crisp, formal lines that suit a stoop or front areaway"],
          ],
        },
      },
      {
        h2: "Picking bluestone at the stone yard",
        paragraphs: [
          "Bluestone comes in two surfaces. Natural cleft is split along the stone's layers, so it is uneven underfoot and varies in shade from piece to piece. Thermal finish is flattened with a torch, which leaves a smoother, more even face that is easier for chairs and table legs. Color is the next choice. Blue-blue is the uniform gray-blue most people picture; full color mixes in lilac, green and rusty brown tones.",
          "Thickness follows the method. Stone set on a slab is often around an inch thick, while dry-laid flags are generally thicker so they do not rock or snap on the gravel. Ask to see actual pieces before ordering, because a sample photo hides the variation.",
        ],
      },
      {
        h2: "How much room the furniture needs",
        paragraphs: [
          "Most owners decide size by what fits between the fences. A better start is the table. A round table for four takes up more ground than people expect once chairs are pushed back, and a rule of thumb is to leave roughly three feet behind each seat so someone can stand up and walk past. A grill needs its own clear spot away from the house wall, the fence and any overhanging branches.",
          "Lay it out with a garden hose and the chairs you already own before the estimate. Ten minutes in the yard answers the question better than a drawing, and it shows us where a step or a planting bed should go.",
        ],
      },
      {
        h2: "Pipes and wires to bury before the pavers go down",
        paragraphs: [
          "Once a patio is finished, running anything under it means lifting pavers and digging through compacted stone. Plastic sleeves laid across the excavation cost little and save that trouble. Think about low-voltage lighting, an outlet near the table, a water line to a planter, or a future gas line to a grill.",
          "The wiring itself is a job for a licensed electrician and gas piping for a licensed plumber; the sleeves just leave them a path. Anything that already needs to stay reachable, like a yard drain grate or a sewer cleanout cap, gets set flush with the new surface instead of buried.",
        ],
      },
      {
        h2: "Front yards follow different rules",
        paragraphs: [
          "A front yard is not just a smaller backyard. In many lower-density residential zones, the city's zoning rules require part of the front yard to stay planted, and parking a car in a front yard is limited or not allowed at all. A new curb cut needs City approval of its own. The public sidewalk beyond your property line is built to DOT standards, not with decorative pavers.",
          "Before paving a front garden from fence to stoop, check the zoning for the lot with an architect or with DOB. We plan the paving around what is allowed and leave the required planting area intact.",
        ],
      },
    ],
    faqs: [
      { question: "How soon can we use a new patio?", answer: "Pavers can usually be walked on once the joints are filled and compacted. Polymeric joint sand needs to stay dry for a period after it is wetted in, so the manufacturer's label sets the wait. A mortar-set patio needs several days before heavy planters or furniture go on it." },
      { question: "Should I keep the leftover pavers?", answer: "Yes. Keep a few full pieces of each size in the cellar or under a deck. Colors shift between production runs, and a spare from the original batch makes a cracked or stained paver easy to swap years later." },
      { question: "Can a patio be built in winter?", answer: "Digging and base work stop when the ground freezes, because frozen soil cannot be compacted properly. Polymeric sand and mortar also need temperatures above freezing. Most patios are scheduled between spring and late fall." },
      { question: "Why do some pavers look different shades on the same patio?", answer: "Concrete pavers vary slightly from pallet to pallet. Installers draw from several pallets at once while laying so the shades blend across the whole surface instead of showing as patches." },
    ],
  },

  "/services/stucco/stucco-repair": {
    blocks: [
      {
        h2: "Tub patch, caulk or real stucco",
        paragraphs: [
          "The hardware store sells stucco patch in a tub and acrylic caulk in a tube, and both have a place. A flexible caulk is right where stucco meets wood trim or a window frame. A brush-on elastomeric filler can bridge hairline cracks before a coat of paint. Neither one rebuilds stucco.",
          "Once a crack is wider than a credit card is thick, or an area sounds hollow, the repair is cement-based material applied in coats, the same way the wall was built. Ready-mix patch from a tub is thin and soft. Spread over a real crack, it bridges the gap for a season, then the crack reopens around its edges and holds water behind the patch.",
        ],
      },
      {
        h2: "Where the patch edges go",
        paragraphs: [
          "A patch shows most at its edges, where new texture meets old. So before cutting, we look for a natural place to stop. Outside corners, window trim, a downspout, a control joint, a change in plane all give the eye a line it already expects. Running the cut out to one of those lines usually makes the repair a bit larger and much harder to spot.",
          "Where no line is nearby, the cut is kept square and the edge is feathered by hand, then the finish is carried past it a few inches. The owner sees chalk marks on the wall before any cutting begins, so the size of the repair is agreed up front.",
        ],
      },
      {
        h2: "Cracks that start in the wall underneath",
        paragraphs: [
          "Stucco only covers the wall. If the brick or block behind it is moving, the crack in the stucco is a symptom. A stair-step crack running up from a window corner on a stucco-covered brick house often traces back to a rusting steel lintel. A long crack that follows a floor line can point to a beam end or a settled foundation.",
          "Patching those cracks without dealing with the cause wastes money, because they open again in the same place. When we see that pattern, we open a small section to look at the masonry, and if movement is involved we will say plainly that a mason or an engineer has to look at it first.",
        ],
      },
      {
        h2: "Common finishes and how hard they are to copy",
        table: {
          headers: ["Finish", "How it is made", "Matching a patch"],
          rows: [
            ["Sand or float finish", "Rubbed with a float to bring up the sand grain", "Fairly easy once the sand size is right"],
            ["Dash", "Mortar thrown or sprayed onto the wall", "Takes practice; the throw has to match the old spatter"],
            ["Skip trowel or Spanish lace", "Troweled in loose, uneven sweeps", "Hand work; depends on the plasterer's hand"],
            ["Smooth trowel", "Pressed flat and dense", "Hardest; every ripple shows in low sun"],
            ["Scored to look like stone", "Lines cut into the wet finish", "Lines are re-cut to line up with the old courses"],
          ],
        },
      },
      {
        h2: "Pipes, lights and brackets that pierce the wall",
        paragraphs: [
          "Every hole through stucco is a place for water to get in. Gas pipes, hose bibs, cable lines, light fixtures, railing brackets and old satellite dish mounts all leave openings that were often sealed once and never again. Water runs down the wall, finds the gap and soaks into the lath or the brick behind.",
          "During a repair we reseal around each one with sealant, not stucco, since the pipe moves and the stucco does not. Dead brackets and abandoned cable holes are removed and patched in. A light fixture on a stucco wall is best mounted on a flat block with sealant at the top and sides and a small gap left open at the bottom so trapped water can drain.",
        ],
      },
    ],
    faqs: [
      { question: "Can I fix hairline cracks myself?", answer: "Fine surface cracks can be filled with a brush-on elastomeric filler or a masonry caulk before painting. Do not smear cement over them. If a crack keeps widening, leaks or the area around it sounds hollow, have it looked at." },
      { question: "Why does a new patch look darker when it rains?", answer: "Fresh stucco soaks up water differently from a wall that has weathered for years, so it shows when wet. The difference fades over time, and a finish coat or paint across the whole wall removes it." },
      { question: "Do you need to come inside the house?", answer: "Most stucco repair is done from outside. We ask to see inside walls only where there are stains or soft plaster, because that shows how far the water has traveled." },
      { question: "How messy is a stucco repair?", answer: "Cutting out old stucco is noisy and dusty for a short time. We cover plantings, windows and walks below the work area, and the debris is bagged and hauled away at the end of the job." },
    ],
  },
};
