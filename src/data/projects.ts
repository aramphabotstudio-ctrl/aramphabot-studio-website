import type { ImageAsset, Project, ProjectCategory, ProjectImageCategory } from "@/types/content";

/*
  Aramphabot Studio project data
  --------------------------------
  This is the project catalogue. Add Thai translations in i18n.ts under the same slug.

  How to add a project:
  1. Copy one full object inside the portfolio array.
  2. Paste it below the existing projects.
  3. Change the slug, title, location, year, status, type, scope, area, and text.
  4. Add real images to public/images/projects/project-slug/.
  5. Replace coverImage and galleryImages with paths such as:
     /images/projects/project-slug/cover.jpg
     /images/projects/project-slug/01.jpg
  6. Keep placeholder: true until all project information and imagery are verified.

  7. Set discipline to "architecture", "interior" or "concept" for the main menu.
     Optional previewIndex picks a gallery photo instead of the cover (0 = first).
     Use previewCrop for presentations with text around the image.

  Storytelling fields:
  - brandPromise: one sentence about what the project should help the owner communicate.
  - spatialMetaphor: the guiding image or idea that turns the story into space.
  - experienceSequence: the visitor/user journey in clear steps.
  - memoryMoments: 1-3 moments people should remember after leaving.
  - materialLogic: why the material palette fits atmosphere, budget, maintenance, and context.
  - businessLogic: how design supports positioning, operations, perceived value, or repeat memory.
  - photoCredit: optional photography credit, for example "Photography: Studio name".
  - galleryImages category: use "Completed", "Concept", "Before", "Diagram", or "Plan" so the
    project detail page can automatically group the images for visitors.

  How to remove a project:
  - Delete the full object from the opening { to the closing }, including the comma.

  Important:
  - Do not add fake clients, fake awards, fake completion years, or unapproved claims.
  - Use "To be confirmed" when a field is not yet verified.
  - If an image path is empty or wrong, the website will show the fallback image.
*/

const image = (
  src: string,
  alt: string,
  category: ProjectImageCategory = "Completed"
): ImageAsset => ({
  src,
  alt,
  category,
});

export const projectImageFallback = image(
  "/images/architecture-hero.jpg",
  "Warm architectural placeholder for Aramphabot Studio architecture and interior design work"
);

const portfolio: Project[] = [
  {
    slug: "luca-beach-club-sichon",
    discipline: "architecture",
    previewIndex: 2,
    title: "Luca Beach Club Sichon",
    location: "Sichon, Nakhon Si Thammarat, Thailand",
    year: "To be confirmed",
    status: "Completed",
    type: "Hospitality",
    scope: "Architecture, interior, and spatial experience design",
    area: "To be confirmed",
    shortDescription:
      "A completed beachfront restaurant and beach club shaped by shade, wind, white fabric, tropical craft, and the sensory memory of Sichon beach.",
    concept:
      "A beachside hospitality space where wind, filtered light, fabric movement, timber craft, and ocean atmosphere become the architecture of arrival and lingering.",
    overview:
      "Luca Beach Club Sichon is designed as a beachfront hospitality setting that draws people toward the sea through a relaxed sequence of arrival, shade, dining, lounging, and open-air gathering. The project responds to Sichon's golden beach, blue sea, coastal road, and the desire to make the shoreline more actively experienced.",
    siteContext:
      "The site sits within the coastal landscape of Sichon in Nakhon Si Thammarat, where sunlight, sea breeze, sand, palms, and ocean view are the primary context. The design frames these conditions as active design material rather than background scenery.",
    spatialSequence:
      "Guests move from the coastal approach into a shaded restaurant volume, then toward terraces, beach seating, open decks, and view moments that gradually loosen the boundary between building, landscape, and sea.",
    brandPromise:
      "A beach club that should be remembered for tropical ease, sensory atmosphere, craft detail, and the feeling of being drawn closer to the sea.",
    spatialMetaphor:
      "A wind-responsive canopy that behaves like a field of waves, filtering light like the shimmer below the surface of water.",
    experienceSequence: [
      "Approach through the coastal landscape of Sichon",
      "Threshold beneath a curved roof and moving white fabric",
      "Release into shaded dining, lounge seating, and ocean view",
      "Pause in beach beds, decks, bar moments, and palm-filtered shade",
      "Afterglow through the memory of wind, fabric, warm timber, and the sea",
    ],
    memoryMoments: [
      "The white fabric canopy moving with the sea breeze",
      "Filtered light rippling across the dining and lounge areas",
      "The transition from shaded restaurant to open beachfront deck",
    ],
    materialLogic:
      "White floors and walls, real timber, natural woven lighting, craft-based graphic painting, loose white fabric, and warm tropical textures create a relaxed beach atmosphere while filtering harsh sun and keeping the space visually light.",
    businessLogic:
      "The design turns the beachfront setting into a recognizable destination experience, supporting check-in value, guest dwell time, social photography, flexible outdoor use, and a hospitality identity rooted in the local coastal atmosphere.",
    designNarrative: [
      "The design begins from the potential of Sichon beach: sunlight, wind, sea smell, golden sand, and the desire for visitors to feel the beach with the body rather than only see it from a distance.",
      "A curved roof with freely hanging white fabric creates shade while allowing natural light to pass through. As wind moves the fabric, light and shadow shift across the space, producing a soft, wave-like atmosphere that changes through the day.",
      "The project combines a simple white architectural base with real timber, woven lamps, tropical furniture, blue accents, and hand-painted white graphics on timber columns to balance beachside ease with a memorable crafted identity.",
    ],
    keyDesignMoves: [
      "Curved roof guiding movement toward the beach",
      "Wind-responsive white fabric canopy",
      "Filtered daylight and soft shade for outdoor use",
      "Open restaurant, lounge, bar, deck, and beach seating sequence",
      "Tropical Bohemian material and craft language",
    ],
    materialAtmosphere:
      "The atmosphere is light, tactile, and coastal: white fabric, white surfaces, warm timber, woven natural material, rattan furniture, blue accents, sand, palms, and ocean light are composed into a relaxed hospitality setting.",
    clientValue:
      "For a beachfront hospitality operator, the project creates a recognizable destination image, supports outdoor activity in strong sun, extends the guest journey from dining to beach lounging, and gives the place a distinct visual memory.",
    editorialClosing:
      "Luca Beach Club Sichon turns natural phenomena into hospitality architecture: shade, wind, light, craft, and the sea become the project's remembered experience.",
    materials: [
      "White fabric canopy",
      "Real timber",
      "White rendered surfaces",
      "Natural woven lighting",
      "Rattan and outdoor lounge furniture",
      "Hand-painted column graphics",
    ],
    photoCredit: "Photography: Nai Review page",
    coverImage: image(
      "/images/projects/luca-beach-club-sichon/cover.webp",
      "Luca Beach Club Sichon beachfront restaurant and beach club by Aramphabot Architects with white fabric canopy, timber columns, lounge seating, palms, and sea view"
    ),
    galleryImages: [
      image("/images/projects/luca-beach-club-sichon/gallery-01.webp", "Curved white fabric canopy and shaded restaurant terrace at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-02.webp", "Close view of wind-moving white fabric canopy with Luca Beach Club Sichon signage beyond"),
      image("/images/projects/luca-beach-club-sichon/gallery-03.webp", "Curved roof edge, white fabric, timber columns, and palm landscape at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-04.webp", "Palms, umbrellas, and layered beach club roofscape at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-05.webp", "Restaurant lounge seating under white fabric canopy looking toward the sea at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-06.webp", "Aerial view of Luca Beach Club Sichon within palm landscape and beachfront outdoor seating"),
      image("/images/projects/luca-beach-club-sichon/gallery-07.webp", "Beachfront seating, timber columns, white canopy, and ocean view at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-08.webp", "Close detail of layered white fabric canopy and timber column at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-09.webp", "Beach club entry path with palms, white stepping forms, and Luca bar pavilion"),
      image("/images/projects/luca-beach-club-sichon/gallery-10.webp", "Interior counter with Luca sign, woven lighting, and patterned column detail"),
      image("/images/projects/luca-beach-club-sichon/gallery-11.webp", "Surfboard menu and ocean-facing bar detail at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-12.webp", "Natural woven pendant light and white wall detail inside Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-13.webp", "Palm trees and white canopy edge under coastal sky at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-14.webp", "Ocean-facing bar, timber shelf, and painted column detail at Luca Beach Club Sichon"),
      image("/images/projects/luca-beach-club-sichon/gallery-15.webp", "Layered white fabric canopy detail filtering daylight at Luca Beach Club Sichon"),
    ],
    featured: true,
    placeholder: false,
  },
  {
    slug: "soulciety-coffee-rayong",
    discipline: "interior",
    previewIndex: 15,
    title: "Soulciety Coffee Rayong",
    location: "Soi Nakhon Rayong 19, Rayong, Thailand",
    year: "To be confirmed",
    status: "Completed",
    type: "Commercial Interior",
    scope: "Adaptive reuse, architecture, interior, landscape, and brand spatial experience design",
    area: "To be confirmed",
    shortDescription:
      "A completed cafe in Rayong transformed from an old storage building into a playful yet composed social space shaped by a white exterior, luminous red ceiling, tactile walls, and brand-led moments of gathering.",
    concept:
      "A cafe as a small social world where a quiet white shell opens into a red, reflective, playful interior that invites people to find their own Soulciety.",
    overview:
      "Soulciety Coffee Rayong reworks an existing storage building on Soi Nakhon Rayong 19 into a cafe for relaxed conversation, everyday rituals, and self-expression. Set about 50 meters from Sukhumvit Road inside a narrow 3.5-meter alley, the project turns a modest leftover structure into a memorable commercial destination.",
    siteContext:
      "The site is tucked inside a calm Rayong neighborhood rather than a busy main-road frontage. Its narrow alley, existing storage structure, surrounding buildings, and quiet approach shaped a design strategy that keeps the exterior restrained while allowing the interior to hold the brand's stronger emotional charge.",
    spatialSequence:
      "Visitors move from the small alley and white cubic exterior into a shaded threshold with reflective ceiling surfaces, then into a cafe interior defined by a glowing red grid ceiling, long table, counter bar, merchandise wall, and softer seating pockets.",
    brandPromise:
      "A cafe that should be remembered for relaxed conversation, playful self-expression, and the small daily ritual of finding one's own social rhythm.",
    spatialMetaphor:
      "A quiet white box that opens into a luminous red social signal, like an inner voice made spatial.",
    experienceSequence: [
      "Approach through a narrow Rayong alley",
      "Threshold at the calm white exterior and garden edge",
      "Reflection below the mirrored porch ceiling",
      "Release into the red luminous grid, counter bar, and cafe seating",
      "Pause at the long table, merchandise display, collected objects, and framed quotes",
      "Afterglow through the memory of red light, white texture, playful branding, and conversation",
    ],
    memoryMoments: [
      "The glowing red ceiling grid spelling the cafe identity",
      "The shift from modest white exterior to playful interior atmosphere",
      "The long table, counter, merchandise wall, and collectibles working as one brand scene",
    ],
    materialLogic:
      "White plaster, textured ceramic wall surfaces, light timber shelving, rammed-earth-toned counter surfaces, red metal and acrylic lighting elements, glass frontage, reflective ceiling tiles, and minimal white-red furniture balance durability, brightness, youthful character, and day-to-day cafe operations.",
    businessLogic:
      "The design turns a tucked-away site into a recognizable destination, giving the cafe a strong visual identity, clear customer flow, social-media memory points, merchandise display, and a flexible set of seating and outdoor moments for everyday use.",
    designNarrative: [
      "The project begins with an old storage building in a quiet Rayong alley. Rather than erase the modest condition of the site, the design uses adaptive reuse to make a calm architectural envelope that feels clean, approachable, and confident from the street.",
      "Inside, the atmosphere deliberately changes. A mirrored threshold ceiling, red luminous grid, long table, counter bar, display wall, and collected objects create a more expressive social world for conversation, pause, and brand memory.",
      "The cafe balances restraint and play: a white exterior and soft landscape temper the neighborhood context, while red light, tactile wall texture, timber shelves, graphic signage, and curated objects make the interior distinct without relying on decorative excess.",
    ],
    keyDesignMoves: [
      "Adaptive reuse of an existing storage building",
      "Calm white exterior as contrast to a vivid interior",
      "Reflective entrance ceiling and red luminous grid",
      "Long table, counter bar, merchandise display, and seating sequence",
      "Entrance garden, outdoor activity edge, and seven parking blocks",
    ],
    materialAtmosphere:
      "The atmosphere moves between quiet minimalism and playful brand energy: white surfaces hold the old structure calmly, while red light, reflective grids, warm timber, tactile counter texture, ceramic wall rhythm, collectibles, and graphic messages create a social interior with a distinct memory.",
    clientValue:
      "For a cafe operator, the project supports brand recognition, customer dwell time, operational clarity, display, photography, and the transformation of a modest alley site into a place people can remember and revisit.",
    editorialClosing:
      "Soulciety Coffee Rayong shows how adaptive reuse, brand narrative, and material rhythm can turn a small cafe into a memorable social world.",
    materials: [
      "White plaster exterior",
      "Reflective ceiling tiles",
      "Red luminous grid ceiling",
      "Rammed-earth-toned counter finish",
      "Textured ceramic wall surface",
      "Light timber shelving",
      "White-red minimalist furniture",
      "Glass frontage",
    ],
    coverImage: image(
      "/images/projects/soulciety/cover.webp",
      "Soulciety Coffee Rayong white cafe facade with curved corner, glass frontage, garden edge, and red vertical sign"
    ),
    galleryImages: [
      image("/images/projects/soulciety/gallery-01.webp", "Street approach to Soulciety Coffee Rayong with white facade, garden edge, and red vertical sign"),
      image("/images/projects/soulciety/gallery-02.webp", "White curved cafe exterior with glass corner, garden planting, and neighborhood power lines"),
      image("/images/projects/soulciety/gallery-03.webp", "Soulciety cafe interior with red ceiling grid, textured wall, timber floor, and soft seating"),
      image("/images/projects/soulciety/gallery-04.webp", "Quiet seating nook with framed art, pale pink chairs, and textured wall inside Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-05.webp", "Reflective porch ceiling and textured entry wall at Soulciety Coffee Rayong"),
      image("/images/projects/soulciety/gallery-06.webp", "Merchandise display and brand objects behind glass at Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-07.webp", "Entry corridor with mirrored ceiling, wood cladding, and tactile wall at Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-08.webp", "Garden edge, white corrugated fence, and outdoor stool near the cafe entrance"),
      image("/images/projects/soulciety/gallery-09.webp", "Mirrored ceiling corridor with textured wall, wood cladding, and cafe signage"),
      image("/images/projects/soulciety/gallery-10.webp", "Close view of reflective tile ceiling and black Soulciety signage"),
      image("/images/projects/soulciety/gallery-11.webp", "Red illuminated ceiling grid above the cafe counter at Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-12.webp", "Red ceiling grid, counter bar, and cafe service area with brand signage"),
      image("/images/projects/soulciety/gallery-13.webp", "Merchandise wall with wood slats, red display niche, books, and framed graphics"),
      image("/images/projects/soulciety/gallery-14.webp", "Long red counter and cafe seating below red illuminated grid ceiling"),
      image("/images/projects/soulciety/gallery-15.webp", "Close detail of red metal ceiling grid and luminous acrylic panels"),
      image("/images/projects/soulciety/gallery-16.webp", "Wide cafe counter elevation with red ceiling grid, product display, and seating"),
      image("/images/projects/soulciety/gallery-17.webp", "Cafe counter and seating with red ceiling grid and playful brand figure"),
      image("/images/projects/soulciety/gallery-18.webp", "Central red table and full-height glass frontage inside Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-19.webp", "Interior seating area with red ceiling grid, wall niches, and soft daylight"),
      image("/images/projects/soulciety/gallery-20.webp", "Cafe table foreground with red counter, illuminated ceiling, and brand figure beyond"),
      image("/images/projects/soulciety/gallery-21.webp", "Gallery wall, textured surface, and red lighting element inside Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-22.webp", "Corner seating and red ceiling grid near the glass frontage at Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-23.webp", "Wide view of Soulciety Coffee interior with red counter, planting, seating, and wall niches"),
      image("/images/projects/soulciety/gallery-24.webp", "Completed white exterior and garden court of Soulciety Coffee Rayong"),
      image("/images/projects/soulciety/gallery-25.webp", "Wide completed facade of Soulciety Coffee Rayong with white wall, trees, and gravel forecourt"),
      image("/images/projects/soulciety/gallery-26.webp", "Close view of the Soulciety circular sign against the white facade and planting"),
      image("/images/projects/soulciety/gallery-27.webp", "Garden courtyard and white cafe entrance with gravel foreground"),
      image("/images/projects/soulciety/gallery-28.webp", "Full exterior elevation of Soulciety Coffee Rayong with gravel parking and neighborhood context"),
      image("/images/projects/soulciety/gallery-29.webp", "Garden tree, white facade, and shaded outdoor seating at Soulciety Coffee"),
      image("/images/projects/soulciety/gallery-30.webp", "Soulciety round sign, glass frontage, and white exterior wall with planting"),
      image("/images/projects/soulciety/before-01.webp", "Existing storage building condition before Soulciety Coffee adaptive reuse", "Before"),
      image("/images/projects/soulciety/before-02.webp", "Existing red gate and wall condition before the Soulciety Coffee renovation", "Before"),
      image("/images/projects/soulciety/before-03.webp", "Existing street edge and storage building before design intervention", "Before"),
      image("/images/projects/soulciety/before-04.webp", "Early site visit at the old storage building before Soulciety Coffee renovation", "Before"),
      image("/images/projects/soulciety/diagram-01.webp", "Soulciety Coffee functional diagram showing cafe area, long table, counter bar, display, kitchen, garden, and parking", "Diagram"),
      image("/images/projects/soulciety/diagram-02.webp", "Soulciety Coffee design diagram highlighting long table, slow bar, and counter bar", "Diagram"),
      image("/images/projects/soulciety/plan.webp", "Soulciety Coffee architectural plan with cafe, service, outdoor, and parking areas", "Plan"),
    ],
    featured: true,
    placeholder: false,
  },
  {
    slug: "suk-sabai-home",
    discipline: "concept",
    previewIndex: 0,
    previewCrop: true,
    title: "Suk Sabai Home",
    location: "Bangkok, Thailand",
    year: "2025",
    status: "Concept",
    type: "Residential",
    scope: "Architecture and interior schematic design proposal",
    area: "Site W12 x L14 m.; living room 7.9 x 3.3 m.; kid home work area 3.3 x 3.8 m.; bathroom 4.0 x 2.8 m.",
    shortDescription:
      "A contemporary residential concept where stillness becomes the heart of living, shaped by courtyard light, quiet walls, soft materiality, and everyday rituals.",
    concept:
      "A home where stillness becomes the heart of living.",
    overview:
      "Suk Sabai Home is a concept-stage contemporary residential project shaped by the idea of Calm Courtyard Minimal. The approach begins not merely with form, but with the rhythm of daily life, gently drawing occupants away from the noise of the outside world and into a quieter, more grounded state of being.",
    siteContext:
      "The source plan identifies a compact site with a 12-metre frontage and 14-metre depth, connected to the main house. The planning study organizes foyer, shoes storage, terrace, private garden, living room, pantry, kid home work area, bedroom foyer, walk-in closet, bathroom, and master bathroom zones as one clear domestic sequence.",
    spatialSequence:
      "The experience begins at a softened exterior wall and courtyard tree, moves through a gentle threshold from outside to inside, releases into a lofty living room connected to the courtyard, then narrows into quieter domestic rooms where study, rest, bathing, storage, and daily rituals are held in warm light.",
    brandPromise:
      "A private home that should be remembered for calm living, natural light, family comfort, and a sense of soft everyday luxury.",
    spatialMetaphor:
      "A calm courtyard vessel where light, shadow, quiet walls, and warm material surfaces turn ordinary routines into small rituals of rest.",
    experienceSequence: [
      "Approach along a restrained private facade",
      "Threshold through the courtyard tree and warm exterior light",
      "Arrival into the foyer, shoes storage, terrace, and private garden pause",
      "Release into the lofty living room and pantry edge",
      "Pause at the kid home work area and family window seat",
      "Retreat through the bedroom foyer, walk-in closet, bathroom, and master bathroom sequence",
      "Afterglow through stillness, soft tones, and a remembered sense of domestic calm",
    ],
    memoryMoments: [
      "The courtyard arrival where a single tree marks the transition from outside to inside",
      "The tall living room volume where stillness, light, and soft materiality shape family life",
      "The bathroom ritual where stone, pendant glow, and framed landscape create everyday restoration",
    ],
    materialLogic:
      "Warm plaster, light timber, soft upholstery, pale stone, bronze-toned lighting, sheer curtains, integrated storage, and muted wall panels create a calm domestic language that feels tactile, maintainable, and quietly refined within a compact home.",
    businessLogic:
      "Although this is a private residential concept, the design demonstrates how Aramphabot Studio can turn compact land, family routines, storage needs, and everyday comfort into a high-perception living environment with strong presentation value before construction.",
    designNarrative: [
      "At the heart of the project is a central courtyard, conceived as more than a garden or an open void. It becomes an emotional threshold, a place for the eye to rest, a source of natural light, and a breathing space for the home throughout the day.",
      "The architectural language is defined by calm monolithic volumes and precisely controlled openings. Curved surfaces and solid walls are not used as decorative gestures, but as spatial tools that filter views, soften light, and slow the movement from the exterior world into the interior realm.",
      "The plan works as a gentle sequence from public to private: arrival, shoes storage, terrace, garden, living, pantry, study, retreat, dressing, and bathing. Each room is compact in footprint but carefully proportioned so that circulation, storage, daylight, and furniture placement feel intentional.",
      "Inside, the main living areas are naturally connected to the courtyard, creating a subtle relationship between people, light, greenery, and silence. The living room, children's study area, and private spaces are arranged to support daily life as a place to pause, recover, and return to oneself.",
    ],
    keyDesignMoves: [
      "Private courtyard arrival with a single tree as the threshold marker",
      "Calm Courtyard Minimal concept organized around stillness, light, and daily rhythm",
      "Monolithic volumes and controlled openings that filter views and soften daylight",
      "Clear domestic zoning from foyer and storage to living, study, bedroom, and bathing",
      "Lofty living room volume to expand a narrow footprint",
      "Integrated storage for shoes, books, toys, wardrobe, and family routines",
      "Soft material continuity between living, study, bedroom, and bathroom",
      "Warm concealed lighting and natural daylight used as the primary atmosphere",
      "Schematic plan and editorial concept imagery that clarify the home before construction",
    ],
    materialAtmosphere:
      "The atmosphere is warm, muted, and tactile: limestone-like surfaces, soft plaster, pale timber, linen-like upholstery, warm recessed lighting, sheer fabric, and stone-toned counters create quiet luxury through restraint, texture, and light.",
    clientValue:
      "For a private residential client, the concept clarifies how the home can feel larger, calmer, and more personal without relying on excessive decoration. It translates family needs into storage, study, rest, and ritual spaces that are easy to understand before construction begins.",
    editorialClosing:
      "Suk Sabai Home speaks quietly, yet carries strength in its details. By reducing the unnecessary, the design allows light, shadow, material, and everyday rituals to become an essential part of the architecture.",
    materials: [
      "Warm plaster",
      "Light timber",
      "Pale stone surfaces",
      "Soft upholstery",
      "Sheer curtains",
      "Bronze-toned lighting",
      "Integrated cabinetry",
      "Muted wall panels",
    ],
    photoCredit: "Concept imagery and schematic study: Aramphabot Studio",
    coverImage: image(
      "/images/projects/suk-sabai-home/cover.webp",
      "Suk Sabai Home private courtyard residence concept with soft exterior wall, courtyard tree, warm lighting, and quiet arrival sequence",
      "Concept"
    ),
    galleryImages: [
      image("/images/projects/suk-sabai-home/gallery-01-arrival-sequence.webp", "Arrival sequence concept for Suk Sabai Home with private courtyard tree, warm threshold lighting, and restrained architectural volume", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-02-living-room.webp", "Lofty living room concept for Suk Sabai Home with soft sofa, stone table, warm shelving, pantry backdrop, and filtered daylight", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-03-kid-home-work-area.webp", "Kid home work area concept with built-in desk, storage, shelving, window seat, and natural light for quiet family routines", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-04-bathroom.webp", "Bathroom concept for Suk Sabai Home with pale stone surfaces, pendant glow, double vanity, and framed landscape view", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-05-living-room-alt.webp", "Alternative living room concept with tall ceiling, courtyard view, integrated shelving, pantry wall, and quiet luxury atmosphere", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-06-master-bedroom.webp", "Master bedroom concept with soft bed platform, display shelving, warm wall panels, and sheer daylight", "Concept"),
      image("/images/projects/suk-sabai-home/gallery-07-master-bedroom-alt.webp", "Master bedroom concept with twin low beds, soft tones, integrated display shelf, and refined everyday comfort", "Concept"),
      image("/images/projects/suk-sabai-home/plan-site-program.webp", "Suk Sabai Home schematic site plan showing foyer, shoes storage, terrace, private garden, living room, pantry, kid home work area, bathroom, master bathroom, and site dimensions", "Plan"),
    ],
    featured: true,
    placeholder: false,
  },
  {
    slug: "boutique-hotel",
    title: "Boutique Hotel",
    location: "Phuket, Thailand",
    year: "To be confirmed",
    status: "Content placeholder",
    type: "Hospitality",
    scope: "Architecture and interior design",
    area: "To be confirmed",
    shortDescription:
      "A boutique hospitality placeholder shaped by arrival sequence, hillside views, and a quiet luxury atmosphere.",
    concept:
      "Architecture as a calm transition between landscape, guest memory, and the emotional rhythm of arrival.",
    overview:
      "This placeholder frames a boutique hotel or resort as an atmosphere-led hospitality project, where arrival, guest orientation, privacy, and memory become the primary design material.",
    siteContext:
      "The story should be adapted to the verified site, but the intended structure reads tropical climate, landscape views, shaded thresholds, service access, and the moment guests shift from public arrival into a quieter guest world.",
    spatialSequence:
      "The experience moves from a compressed arrival into a shaded lobby, then toward framed views, guest lounges, rooms, and slower outdoor edges that let light and landscape pace the stay.",
    brandPromise:
      "A hospitality retreat that should be remembered for calm arrival, privacy, and a sense of place rather than decorative spectacle.",
    spatialMetaphor:
      "A quiet threshold between journey and rest, where landscape slowly enters the guest experience.",
    experienceSequence: [
      "Approach through compressed arrival",
      "Threshold into shaded reception",
      "Release toward framed view and guest lounge",
      "Pause at room, garden, and outdoor edges",
      "Afterglow through a clear memory of light, stone, and quiet hospitality",
    ],
    memoryMoments: [
      "The first shaded arrival after travel",
      "A framed landscape view held from the lobby",
      "Evening light across stone, timber, and water",
    ],
    materialLogic:
      "Stone, plaster, timber, and muted metal are selected for tropical durability, soft shadow, tactile calm, and a restrained hospitality identity that can age well.",
    businessLogic:
      "The spatial story supports project positioning, room-rate perception, photography, guest orientation, and a stronger memory of arrival for repeat communication.",
    designNarrative: [
      "Use this placeholder page for a boutique hotel or resort project once confirmed photography, site information, project area, and narrative are available.",
      "The page is structured around concept, design narrative, key moves, material palette, and gallery imagery so the studio can replace content without changing the template.",
    ],
    keyDesignMoves: [
      "Layered arrival sequence",
      "Framed landscape views",
      "Shaded guest thresholds",
      "Warm material transitions",
    ],
    materialAtmosphere:
      "Limestone, textured plaster, timber, and muted bronze should create hospitality value through calm texture, filtered daylight, and a sense of quiet arrival rather than decorative excess.",
    clientValue:
      "For a hotel owner or developer, the design direction supports stronger guest memory, clearer positioning, and a spatial experience that can be translated into operations, photography, and brand communication.",
    editorialClosing:
      "The project should express luxury through sequence, restraint, and the emotional memory of arrival.",
    materials: ["Limestone", "Textured plaster", "Timber", "Muted bronze metal"],
    coverImage: image(
      "/images/hospitality.jpg",
      "Boutique hotel design placeholder with layered warm materials for hospitality design in Thailand"
    ),
    galleryImages: [
      image("/images/gallery-light.jpg", "Architectural light study placeholder for a boutique hotel arrival sequence"),
      image("/images/gallery-material.jpg", "Material palette placeholder with stone, timber, and warm plaster tones"),
      image("/images/gallery-lounge.jpg", "Hospitality lounge atmosphere placeholder for a calm guest experience"),
    ],
    featured: true,
    placeholder: true,
  },
  {
    slug: "pool-villa",
    title: "Pool Villa",
    location: "Southern Thailand",
    year: "To be confirmed",
    status: "Content placeholder",
    type: "Residential",
    scope: "Architecture and interior design",
    area: "To be confirmed",
    shortDescription:
      "A private villa placeholder organized around water, privacy, filtered light, and warm material textures.",
    concept:
      "A domestic retreat shaped by privacy, courtyard air, water, and the slow sequence of daily rituals.",
    overview:
      "This placeholder positions a pool villa as a private retreat where domestic life, hospitality comfort, and tropical ease are composed through water, privacy, and warm material tactility.",
    siteContext:
      "The future verified story should respond to sun path, prevailing breeze, privacy from neighboring plots, landscape edges, and the way daily rituals unfold between interior rooms and outdoor living areas.",
    spatialSequence:
      "Arrival is kept quiet, then the plan opens toward a protected courtyard, pool edge, shaded living space, private rooms, and intimate corners for slower morning and evening routines.",
    brandPromise:
      "A private retreat that turns everyday rituals into a calm sequence of water, shade, privacy, and family memory.",
    spatialMetaphor:
      "A sheltered courtyard house where water becomes the center of domestic rhythm.",
    experienceSequence: [
      "Quiet arrival and privacy screen",
      "Release into courtyard air and pool reflection",
      "Open living at the shaded edge",
      "Private rooms held behind softer thresholds",
      "Afterglow through morning light, water, and slow domestic rituals",
    ],
    memoryMoments: [
      "The first view of water after entry",
      "A shaded family gathering edge",
      "Soft evening light across warm plaster and timber",
    ],
    materialLogic:
      "Timber, limestone, plaster, and neutral fabric create warmth at human scale while supporting shade, maintenance, and long-term comfort in a tropical setting.",
    businessLogic:
      "The design supports residential comfort, villa guest-readiness, privacy, perceived property value, and memorable photography without relying on excess decoration.",
    designNarrative: [
      "Use this placeholder page for a pool villa or private residence once the verified site, project area, drawings, and photography are ready.",
      "The structure supports both residential and hospitality positioning without inventing client names, awards, or completion claims.",
    ],
    keyDesignMoves: [
      "Courtyard-centered planning",
      "Filtered tropical light",
      "Indoor-outdoor privacy layers",
      "Warm surfaces at human scale",
    ],
    materialAtmosphere:
      "Timber, limestone, textured plaster, and soft neutral fabric should make the villa feel grounded, shaded, tactile, and comfortable across daylight and evening use.",
    clientValue:
      "For private owners or villa developers, the design improves privacy, daily comfort, guest-readiness, and the long-term emotional value of the property.",
    editorialClosing:
      "The villa should feel less like a showpiece and more like a calm framework for living with air, water, and shade.",
    materials: ["Timber", "Limestone", "Textured plaster", "Soft neutral fabric"],
    coverImage: image(
      "/images/residence.jpg",
      "Pool villa design Thailand placeholder with warm light, privacy, and water-led atmosphere"
    ),
    galleryImages: [
      image("/images/home-interior.jpg", "Warm residential interior placeholder for a private pool villa retreat"),
      image("/images/gallery-material.jpg", "Natural material detail placeholder for villa architecture and interiors"),
      image("/images/about-interior.jpg", "Soft light and spatial sequence placeholder for residential design"),
    ],
    featured: true,
    placeholder: true,
  },
  {
    slug: "cafe",
    title: "Cafe",
    location: "Bangkok, Thailand",
    year: "To be confirmed",
    status: "Content placeholder",
    type: "Interior",
    scope: "Interior design",
    area: "To be confirmed",
    shortDescription:
      "A cafe placeholder designed around movement, texture, service clarity, and everyday rituals.",
    concept:
      "An urban interior where material, counter rhythm, seating pockets, and light shape a memorable daily pause.",
    overview:
      "This placeholder describes a cafe as a compact urban experience where service clarity, customer rhythm, seating variety, and material identity work together without visual noise.",
    siteContext:
      "The future project story should read street visibility, pedestrian approach, frontage, acoustic conditions, morning and evening use, and the operational needs behind the counter.",
    spatialSequence:
      "Customers move from the street threshold to the ordering counter, then into seating pockets with different levels of openness before returning to the city with a clear memory of material and light.",
    brandPromise:
      "A cafe that feels calm, precise, and memorable enough for a short visit to become part of an everyday ritual.",
    spatialMetaphor:
      "A composed pause inside the city, shaped by counter rhythm, material touch, and filtered light.",
    experienceSequence: [
      "Street frontage and first glance",
      "Clear threshold into ordering rhythm",
      "Choice of open and intimate seating pockets",
      "Pause through light, scent, material, and conversation",
      "Exit with a simple memory of texture and calm service",
    ],
    memoryMoments: [
      "A distinct counter moment",
      "Material texture at hand level",
      "Filtered light on the seating edge",
    ],
    materialLogic:
      "Stone, timber veneer, warm metal, and textured walls create identity within compact space while remaining durable for high-frequency public use.",
    businessLogic:
      "The design clarifies ordering flow, improves customer dwell quality, strengthens brand recall, and gives the cafe a visual language for social content.",
    designNarrative: [
      "Use this placeholder page for a cafe project after verified project status, photography, and operational context are confirmed.",
      "The editorial structure supports a concise commercial story while keeping claims factual and easy to update.",
    ],
    keyDesignMoves: [
      "Clear service counter sequence",
      "Layered seating atmospheres",
      "Material identity without noise",
      "Street-to-interior transition",
    ],
    materialAtmosphere:
      "Stone, timber veneer, warm metal, and textured wall finishes should create a distinct cafe identity while staying durable, calm, and commercially practical.",
    clientValue:
      "For a food and beverage owner, the design clarifies service flow, strengthens spatial identity, and gives everyday customers a place they can remember and return to.",
    editorialClosing:
      "The cafe should turn a short daily visit into a composed sequence of threshold, service, pause, and return.",
    materials: ["Stone", "Timber veneer", "Warm metal", "Textured wall finish"],
    coverImage: image(
      "/images/commercial.jpg",
      "Cafe design Bangkok placeholder with precise material contrast and a clear service counter rhythm"
    ),
    galleryImages: [
      image("/images/services-interior.jpg", "Commercial interior placeholder for cafe seating and service flow"),
      image("/images/gallery-material.jpg", "Material composition placeholder for a refined cafe interior"),
      image("/images/commercial.jpg", "Facade and threshold placeholder for an urban cafe in Bangkok"),
    ],
    featured: true,
    placeholder: true,
  },
  {
    slug: "restaurant",
    title: "Restaurant",
    location: "Eastern Thailand",
    year: "To be confirmed",
    status: "Content placeholder",
    type: "Restaurant",
    scope: "Architecture and interior design",
    area: "To be confirmed",
    shortDescription:
      "A restaurant placeholder that frames atmosphere, service flow, social gathering, and evening light.",
    concept:
      "A dining environment composed as a sequence of breeze, horizon, gathering, and warm evening memory.",
    overview:
      "This placeholder frames a restaurant as a hospitality setting where guest arrival, service movement, table atmosphere, and evening memory are designed as one integrated experience.",
    siteContext:
      "The verified project story should clarify view, noise, outdoor comfort, kitchen and service access, dining capacity, weather protection, and how the restaurant meets its local market.",
    spatialSequence:
      "Guests arrive through a defined threshold, pass into a shared dining room, find framed view moments, and move through zones that shift from open gathering to more intimate tables.",
    brandPromise:
      "A dining place remembered for atmosphere, gathering, service clarity, and the warm transition from day to evening.",
    spatialMetaphor:
      "A layered table landscape where breeze, horizon, and evening light organize the meal.",
    experienceSequence: [
      "Defined arrival and host threshold",
      "Release into shared dining atmosphere",
      "View and breeze orientation",
      "Shift from open gathering to intimate tables",
      "Afterglow through warm light, service rhythm, and social memory",
    ],
    memoryMoments: [
      "A framed view from the dining room",
      "Warm evening light across the table",
      "The transition from open gathering to quieter conversation",
    ],
    materialLogic:
      "Timber, aggregate stone, bronze-toned metal, and lime plaster hold evening warmth while staying robust for restaurant operations and public use.",
    businessLogic:
      "The design supports table atmosphere, service flow, guest photography, clearer positioning, and a dining identity that can be remembered beyond a single meal.",
    designNarrative: [
      "Use this placeholder page for restaurant or hospitality work once official visuals and program details are ready.",
      "The template allows the studio to describe guest movement, service clarity, atmosphere, and material logic in one refined project story.",
    ],
    keyDesignMoves: [
      "Framed view moments",
      "Breeze-led seating orientation",
      "Layered roof and shade",
      "Evening light material palette",
    ],
    materialAtmosphere:
      "Timber, stone aggregate, bronze-toned metal, and lime plaster should hold warm evening light while remaining robust for public hospitality use.",
    clientValue:
      "For a restaurant operator, the design supports clearer service, stronger guest atmosphere, better photo memory, and a dining identity that can grow beyond decoration.",
    editorialClosing:
      "The restaurant should create value through atmosphere, movement, and the memory of gathering.",
    materials: ["Timber", "Stone aggregate", "Bronze-toned metal", "Lime plaster"],
    coverImage: image(
      "/images/journal-hospitality.jpg",
      "Restaurant design Thailand placeholder with layered hospitality atmosphere and warm evening light"
    ),
    galleryImages: [
      image("/images/hospitality.jpg", "Hospitality dining atmosphere placeholder for restaurant design"),
      image("/images/gallery-light.jpg", "Architectural light placeholder for a restaurant threshold and view sequence"),
      image("/images/journal-material.jpg", "Warm material palette placeholder for restaurant interiors"),
    ],
    placeholder: true,
  },
  {
    slug: "commercial-interior",
    title: "Commercial Interior",
    location: "Bangkok, Thailand",
    year: "To be confirmed",
    status: "Content placeholder",
    type: "Commercial Interior",
    scope: "Interior design and spatial experience",
    area: "To be confirmed",
    shortDescription:
      "A commercial interior placeholder for workplace, retail, showroom, or mixed-use interior environments.",
    concept:
      "A composed interior system where circulation, brand touchpoints, material restraint, and operational clarity work together.",
    overview:
      "This placeholder positions a commercial interior as a disciplined spatial system for workplace, retail, showroom, or mixed-use environments that need both identity and operational clarity.",
    siteContext:
      "The future story should read building constraints, user journey, public/private boundaries, lighting conditions, customer or staff flow, and how the interior supports the business model.",
    spatialSequence:
      "The experience should guide people from entry and first impression through orientation points, active working or display zones, quieter support areas, and a clear exit memory.",
    brandPromise:
      "A commercial interior that makes a brand, workplace, or retail experience feel composed, legible, and quietly valuable.",
    spatialMetaphor:
      "An ordered interior framework where movement, display, work, and support spaces are held in one calm system.",
    experienceSequence: [
      "Entry and first orientation",
      "Clear route toward active commercial zones",
      "Focused display, work, or consultation moments",
      "Support areas kept calm and operationally clear",
      "Exit with a strong impression of order and material restraint",
    ],
    memoryMoments: [
      "A clear first impression at entry",
      "A material or lighting moment tied to the brand",
      "A legible path that makes the space easy to use",
    ],
    materialLogic:
      "Warm render, stone tile, timber-look finish, and bronze metal create a durable, maintainable, and professional atmosphere without visual clutter.",
    businessLogic:
      "The design improves orientation, operations, customer confidence, staff flow, perceived value, and the physical expression of brand identity.",
    designNarrative: [
      "Use this placeholder page for verified commercial interior work once the project owner approves photography, location, scope, and project story.",
      "The content supports commercial clarity while avoiding unverified performance claims, client names, or awards.",
    ],
    keyDesignMoves: [
      "Clear customer or user journey",
      "Flexible commercial planning",
      "Material palette with quiet identity",
      "Lighting and threshold hierarchy",
    ],
    materialAtmosphere:
      "Warm gray render, stone tile, timber-look finish, and bronze metal should give the interior a restrained identity that feels durable, professional, and easy to maintain.",
    clientValue:
      "For commercial owners, the design can clarify navigation, support operations, improve customer confidence, and translate brand character into a physical environment.",
    editorialClosing:
      "The interior should make business use feel composed, legible, and quietly memorable.",
    materials: ["Warm gray render", "Stone tile", "Timber-look finish", "Bronze metal"],
    coverImage: image(
      "/images/workplace.jpg",
      "Commercial interior placeholder with layered workplace atmosphere and restrained material identity"
    ),
    galleryImages: [
      image("/images/workplace.jpg", "Workplace interior atmosphere placeholder for commercial interior design"),
      image("/images/services-interior.jpg", "Commercial material and light placeholder for a refined interior experience"),
      image("/images/adaptive.jpg", "Flexible commercial planning placeholder for showroom, retail, or workplace use"),
    ],
    placeholder: true,
  },
];

export const projects = portfolio.filter((project) => !project.placeholder);

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.type))),
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectsBySlug = projects.reduce<Record<string, Project>>((index, project) => {
  index[project.slug] = project;
  return index;
}, {});

export function getProjectBySlug(slug: string) {
  return Object.hasOwn(projectsBySlug, slug) ? projectsBySlug[slug] : undefined;
}
