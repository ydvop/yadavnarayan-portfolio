import { type Tool, tools } from "@/lib/stack";

type Name = keyof typeof tools;

const groups: { name: string; line: string; tools: Name[] }[] = [
  {
    name: "Make",
    line: "Films, motion and design.",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop", "Lightroom", "Figma"],
  },
  {
    name: "Build",
    line: "Websites and products, with a lot of AI.",
    tools: ["Claude", "ChatGPT", "Gemini", "Antigravity", "Higgsfield", "Vercel"],
  },
];

export function Stack() {
  return (
    <section id="stack" className="shell section" aria-labelledby="stack-title">
      <div className="inset">
        <div className="section-head">
          <h2 id="stack-title">My stack</h2>
        </div>
        <div className="stack">
          {groups.map((group) => (
            <div key={group.name} className="kit" data-tone={group.name.toLowerCase()}>
              <div>
                <h3>{group.name}</h3>
                <p className="mute">{group.line}</p>
              </div>
              <ul>
                {group.tools.map((name) => {
                  const { icon, box = 24, evenOdd }: Tool = tools[name];
                  return (
                    <li key={name}>
                      <span className="swatch">
                        <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true">
                          <path fillRule={evenOdd ? "evenodd" : "nonzero"} d={icon} />
                        </svg>
                      </span>
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
