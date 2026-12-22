/**
 * Every project on the site. To add one, add an entry here: the homepage tile,
 * the case page, the "next project" link and the sitemap all follow from it.
 */
export type Media = {
  /** Image path, or the poster frame when `video` is set. */
  image: string;
  /** File name in the R2 bucket. */
  video?: string;
  alt: string;
  /** Real pixel proportions of the piece, width / height. */
  ratio: number;
  caption?: string;
  /** Makes the caption a link. */
  href?: string;
  /** Show player controls and sound instead of a silent loop. */
  player?: boolean;
};

export type Block =
  | { type: "text"; heading: string; body: string[] }
  | { type: "media"; items: Media[] };

export type Project = {
  slug: string;
  /** Which tab it belongs under: video work, or websites and products. */
  kind: "video" | "product";
  /** On the homepage, shown only under its own tab and not under "All". */
  archive?: boolean;
  title: string;
  /** Muted line next to the title on the homepage. */
  line: string;
  summary: string;
  cover: Media;
  /** Homepage tile (16:10), when the cover doesn't crop well. */
  tile?: Media;
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  blocks: Block[];
};

export const projects: Project[] = [
  {
    slug: "uxindia-2026",
    kind: "video",
    title: "UXINDIA 2026",
    line: "Stage visuals, films, website and production",
    summary:
      "Creative and production for a five-day design conference in Bengaluru, from the stage screens to the run of show.",
    cover: {
      image: "/media/uxindia-stage.jpg",
      video: "uxindia-stage.mp4",
      alt: "UXINDIA 2026 stage graphic: a drifting black grid of bright pixel-art tiles",
      ratio: 2200 / 676,
    },
    tile: {
      image: "/media/uxindia-tile.jpg",
      video: "uxindia-tile.mp4",
      alt: "Opening keynote sequence for UXINDIA 2026",
      ratio: 1.6,
    },
    meta: [
      { label: "Role", value: "Creative and production lead" },
      { label: "With", value: "Happening Design" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "ux-india.org", href: "https://www.ux-india.org" }],
    blocks: [
      {
        type: "text",
        heading: "The week",
        body: [
          "UXINDIA 2026 ran from 23 to 27 September across two venues in Bengaluru: the Leadership Summit at The Leela Bhartiya City, and the Rising Leaders Forum at Srishti Manipal.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-speakers-grid.jpg",
            video: "uxindia-speakers-grid.mp4",
            alt: "Opening keynote sequence introducing Kaladhar Bapu on an orange screen",
            ratio: 1920 / 590,
            caption: "Opening keynote",
          },
          {
            image: "/media/uxindia-speaker-reveal.jpg",
            video: "uxindia-speaker-reveal.mp4",
            alt: "Speaker introduction for Bill Grady on a deep blue screen",
            ratio: 1920 / 656,
            caption: "Speaker introduction",
          },
        ],
      },
      {
        type: "text",
        heading: "On stage",
        body: [
          "The widest graphics were made at 4992 × 1536, more than three times as wide as they are tall. Speakers got an animated introduction with their name, role and portrait, and a looping grid held the screen in between.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-opener.jpg",
            video: "uxindia-opener.mp4",
            alt: "Opening film for UXINDIA 2026",
            ratio: 1600 / 492,
            caption: "Opening film",
            player: true,
          },
        ],
      },
      {
        type: "text",
        heading: "Online",
        body: [
          "The website carried the same week: both tracks, the schedule, tickets and the speakers. It was nominated on Awwwards.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-web-shift.jpg",
            alt: "UXINDIA 2026 website: This is not a conference, this is a shift, above a curved strip of event photos",
            ratio: 2,
            caption: "More about the website",
            href: "/work/uxindia-website",
          },
        ],
      },
      {
        type: "text",
        heading: "Off stage",
        body: [
          "The work around the screens mattered as much: the run of show, the photo and video crews, and the films that came out after the event.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-loop.jpg",
            video: "uxindia-loop.mp4",
            alt: "Looping screen reading Lead the Way Forward beside a rotating dotted pattern",
            ratio: 1920 / 480,
            caption: "Holding loop",
          },
        ],
      },
    ],
  },
  {
    slug: "prodbeast",
    kind: "product",
    title: "ProdBeast",
    line: "Video review and publishing, in one place",
    summary:
      "A workspace where video teams review a cut, approve it and publish it to YouTube.",
    cover: {
      image: "/media/prodbeast-review.jpg",
      alt: "ProdBeast review screen: a cut with a comment pinned to the frame, the thread beside it and an Approve button",
      ratio: 1.6,
      caption: "Review",
    },
    meta: [
      { label: "Role", value: "Founder, product and design" },
      { label: "Platforms", value: "Web, iOS, Premiere Pro" },
      { label: "Year", value: "2026" },
    ],
    links: [
      { label: "prodbeast.in", href: "https://www.prodbeast.in" },
      { label: "App Store", href: "https://apps.apple.com/in/app/prodbeast/id6828553855" },
      { label: "Adobe Exchange", href: "https://exchange.adobe.com/apps/cc/e14302fc/prodbeast" },
    ],
    blocks: [
      {
        type: "text",
        heading: "The problem",
        body: [
          "Feedback on a video usually arrives as a voice note with no timecode, in a chat nobody can find later. Then someone downloads the final file just to upload it again.",
          "I have been editing since I was 12, so I knew that loop well.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/prodbeast-dashboard.jpg",
            alt: "Dashboard with projects, counts by status and recent uploads",
            ratio: 1.6,
            caption: "Dashboard",
          },
          {
            image: "/media/prodbeast-queue.jpg",
            alt: "Review queue listing each video with its uploader, size and status",
            ratio: 1.6,
            caption: "Review queue",
          },
        ],
      },
      {
        type: "text",
        heading: "The product",
        body: [
          "An editor uploads a cut. Reviewers watch it in the browser and pin comments to the exact frame. Once it is approved, it goes to YouTube with its title, thumbnail and schedule already set.",
          "Inside Premiere Pro, a panel places those comments on the timeline as markers.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/prodbeast-analytics.jpg",
            alt: "Analytics for a published video, with views, watch time and a daily chart",
            ratio: 1.6,
            caption: "Analytics after publishing. All screens use sample data.",
          },
        ],
      },
      {
        type: "text",
        heading: "What it leaves out",
        body: [
          "ProdBeast never becomes the place your files live. Masters stay in your own Google Drive. Reviewers don't need an account either, because a sign-up form is where feedback tends to stop.",
        ],
      },
    ],
  },
  {
    slug: "happening-cms",
    kind: "product",
    title: "Happening Journal CMS",
    line: "A blog your AI agent can run",
    summary: "A publishing system where you can write a post yourself, or ask your own AI agent to do it without opening the CMS.",
    cover: {
      image: "/media/cms-home.jpg",
      alt: "CMS home screen with recent posts, scheduled posts and drafts",
      ratio: 1.6,
    },
    meta: [
      { label: "Role", value: "Product and build" },
      { label: "With", value: "Happening Design" },
      { label: "Built on", value: "Payload" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "Read the Journal", href: "https://happening.design/blogs/" }],
    blocks: [
      {
        type: "text",
        heading: "The idea",
        body: [
          "Most blogs go quiet because writing is one job and the CMS is another. Here you connect Claude, ChatGPT or Cursor once, then ask it for a post.",
          "The agent reads how the blog works, writes a draft using its real building blocks and sends you a preview link. When you say yes, it publishes or schedules it.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/cms-agents.jpg",
            alt: "List of AI apps teammates have connected, with when each was last used",
            ratio: 1.6,
            caption: "Connected AI apps",
          },
          {
            image: "/media/cms-editor.jpg",
            alt: "Post editor with title, summary, cover image, topics and an option to email subscribers",
            ratio: 1.6,
            caption: "Or write it yourself",
          },
        ],
      },
      {
        type: "text",
        heading: "The guardrails",
        body: [
          "An agent acts as the person who connected it, with the same permissions. Before anything goes live it has to show the post and wait for a clear yes.",
          "The CMS also checks the text itself. If it finds a password, someone’s private details or placeholder copy, it refuses to publish, whatever the agent says.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/cms-interactive.jpg",
            alt: "A live demo inside a published post: two pancake recipe cards loading side by side, each with a working servings slider",
            ratio: 1.6,
            caption: "An interactive figure from a published post",
          },
        ],
      },
      {
        type: "text",
        heading: "The rest of it",
        body: [
          "Posts can hold working pieces like this one, not just pictures. Scheduled posts go live on time, and subscribers get an email when a new one is out.",
        ],
      },
    ],
  },
  {
    slug: "oonjal",
    kind: "product",
    title: "Oonjal",
    line: "A website for a therapy practice",
    summary: "A calm website for a therapy practice, built around a swing.",
    cover: {
      image: "/media/oonjal-hero.jpg",
      alt: "Oonjal homepage: the word Steady in script behind a wooden swing in a sunlit courtyard",
      ratio: 1.6,
    },
    meta: [
      { label: "Role", value: "Design and build" },
      { label: "For", value: "Oonjal" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "theoonjal.com", href: "https://www.theoonjal.com" }],
    blocks: [
      {
        type: "text",
        heading: "The idea",
        body: [
          "Oonjal means swing in Tamil and Malayalam. It moves back and forth without needing to arrive anywhere, which is also a fair description of getting better.",
          "So the swing became the whole site. It hangs in a courtyard, and it carries the story from the first screen to the last.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/oonjal-meaning.jpg",
            alt: "The meaning of oonjal, with words lighting up as you scroll",
            ratio: 1.6,
            caption: "Words light up as you read",
          },
          {
            image: "/media/oonjal-journey.jpg",
            alt: "Step two of five, Understand, beside a hanging swing and a wave that settles",
            ratio: 1.6,
            caption: "The wave settles as you go",
          },
        ],
      },
      {
        type: "text",
        heading: "The pace",
        body: [
          "People often look for a therapist on a bad day, so nothing here rushes them. One thought sits on each screen, the light is warm, and the way to book is always there without shouting.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/oonjal-pause.jpg",
            alt: "The swing in its courtyard with the line: moving back and forth isn’t going backwards",
            ratio: 1.6,
            caption: "The line the site is built on",
          },
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/oonjal-cards.jpg",
            alt: "A stack of courtyard scenes, one reading: your pace matters",
            ratio: 1.6,
            caption: "What the practice promises",
          },
        ],
      },
    ],
  },
  {
    slug: "offscript",
    kind: "product",
    title: "OffScript",
    line: "Rehearse the conversation you're dreading",
    summary:
      "A voice app for practising difficult everyday conversations, out loud, before you have the real one.",
    cover: {
      image: "/media/offscript-home.jpg",
      alt: "OffScript home screen asking: which conversation feels hard right now?",
      ratio: 16 / 10,
    },
    meta: [
      { label: "Role", value: "Product and design" },
      { label: "Platform", value: "Web, voice" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "Try OffScript", href: "https://off-script-ecru.vercel.app" }],
    blocks: [
      {
        type: "text",
        heading: "The idea",
        body: [
          "Returning a kettle. Bargaining. Asking a landlord to fix the tap. Small conversations, but plenty of people put them off for weeks.",
          "OffScript lets you say it once to someone who talks back, before it counts.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/offscript-call.jpg",
            alt: "A live practice call with Ramesh, a shopkeeper",
            ratio: 4 / 5,
            caption: "The call",
          },
          {
            image: "/media/offscript-report.jpg",
            alt: "The report after a call, quoting what the person said",
            ratio: 4 / 5,
            caption: "The report, shown with sample data",
          },
        ],
      },
      {
        type: "text",
        heading: "How it works",
        body: [
          "You describe the situation and choose how much the other person should push back. Then you take a call of up to five minutes with an AI playing them.",
          "Afterwards you get a short report built from your own words: what worked, one habit worth noticing, and one thing to try next.",
        ],
      },
      {
        type: "text",
        heading: "The tone",
        body: [
          "It had to feel calm. There are no streaks, scores or cheering. It is a quiet room to practise in.",
        ],
      },
    ],
  },
  {
    slug: "design-pitch",
    kind: "product",
    archive: true,
    title: "Design Pitch 2027",
    line: "Website design",
    summary: "The site for a programme that takes a working prototype all the way to a live demo day.",
    cover: {
      image: "/media/designpitch-hero.jpg",
      alt: "Design Pitch 2027 homepage: Don’t just build it. Launch it.",
      ratio: 1.6,
    },
    meta: [
      { label: "Role", value: "Website design" },
      { label: "With", value: "Happening Design, for UMO Design" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "designpitch.ai", href: "https://www.designpitch.ai" }],
    blocks: [
      {
        type: "text",
        heading: "The message",
        body: [
          "In 2026 the showcase was the finish line. In 2027 it is the last step of a longer journey, with months of real users in between. The headline says it in six words: don’t just build it, launch it.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/designpitch-pattern.jpg",
            alt: "A band of geometric flowers, half drawn as outlines and half filled with colour",
            ratio: 1.6,
            caption: "From outline to colour",
          },
          {
            image: "/media/designpitch-journey.jpg",
            alt: "The journey laid out as five coloured cards",
            ratio: 1.6,
            caption: "The journey",
          },
        ],
      },
      {
        type: "text",
        heading: "The idea",
        body: [
          "The pattern makes the same point as the words. It starts as a construction drawing and fills with colour as it goes, the way a prototype turns into a product.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/designpitch-tracks.jpg",
            alt: "Two tracks, New Product and Emerging Product, on lilac",
            ratio: 1.6,
            caption: "Two tracks",
          },
          {
            image: "/media/designpitch-judge.jpg",
            alt: "Judging criteria shown as coloured bars on pink",
            ratio: 1.6,
            caption: "How entries are judged",
          },
        ],
      },
    ],
  },
  {
    slug: "uxindia-website",
    kind: "product",
    archive: true,
    title: "UXINDIA website",
    line: "Website design",
    summary:
      "The site for UXINDIA 2026, covering both tracks, the schedule, tickets and the speakers.",
    cover: {
      image: "/media/uxindia-web-shift.jpg",
      alt: "UXINDIA 2026 website: This is not a conference, this is a shift, above a curved strip of event photos",
      ratio: 2,
    },
    tile: {
      image: "/media/uxindia-web-tile.jpg",
      alt: "UXINDIA 2026 website",
      ratio: 1.6,
    },
    meta: [
      { label: "Role", value: "Design" },
      { label: "With", value: "The team at Happening Design" },
      { label: "Year", value: "2026" },
    ],
    links: [
      { label: "ux-india.org", href: "https://www.ux-india.org" },
      { label: "Awwwards nominee", href: "https://www.awwwards.com/sites/ux-india-2026" },
    ],
    blocks: [
      {
        type: "text",
        heading: "The site",
        body: [
          "A conference site does several jobs. Before the event it explains who it is for and sells the ticket. During the week it is the schedule. Afterwards it is where people find the talks.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-web-hero.jpg",
            alt: "Homepage opening over a full auditorium",
            ratio: 1.6,
            caption: "Home",
          },
          {
            image: "/media/uxindia-web-stage.jpg",
            alt: "Nine programmes as dark cards with small 3D objects",
            ratio: 1.6,
            caption: "What’s on stage",
          },
        ],
      },
      {
        type: "text",
        heading: "Two tracks",
        body: [
          "Senior leaders and people early in their careers come for different reasons, so each track has its own colour, venue, dates and page inside one shared design.",
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-web-tracks.jpg",
            alt: "Two large cards, green for the Leadership Summit and yellow for the Rising Leaders Forum",
            ratio: 1.6,
            caption: "Two tracks, two colours",
          },
          {
            image: "/media/uxindia-web-speakers.jpg",
            alt: "Speaker cards in pink, orange, blue and green",
            ratio: 1.6,
            caption: "Rising Leaders Forum speakers",
          },
        ],
      },
      {
        type: "media",
        items: [
          {
            image: "/media/uxindia-web-moments.jpg",
            alt: "A full-width photo of the audience under the heading Moments That Matter",
            ratio: 1.6,
            caption: "Highlights",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
