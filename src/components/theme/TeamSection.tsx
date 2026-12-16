
const TEAMS = [
  {
    name: "CORE TEAM",
    color: "#fbbc05",
    className: "md:col-span-2",
    members: [],
  },
  {
    name: "SPEAKERS",
    color: "#4285f4",
    className: "",
    members: [],
  },
  {
    name: "SPONSORS",
    color: "#ea4335",
    className: "",
    members: [],
  },
  {
    name: "PR TEAM",
    color: "#34a853",
    className: "",
    members: [],
  },
  {
    name: "WEBSITE / TECH",
    color: "#fbbc05",
    className: "",
    members: [],
  },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative mx-auto w-full max-w-5xl scroll-mt-28 overflow-hidden px-5 py-12 sm:py-24"
    >
      {/* Decorative orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-72 w-72 rounded-full border border-[#4285f4]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 h-48 w-48 rounded-full border border-dashed border-[#fbbc05]/25"
      />

      {/* Heading */}
      <div className="relative z-10 mb-8 sm:mb-14">
        <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl">
          OUR
          <br />
          <span className="text-[#fbbc05]">TEAM.</span>
        </h2>
      </div>

      {/* Team panels */}
      <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {TEAMS.map((team) => (
          <article
            key={team.name}
            className={`group relative min-h-28 overflow-hidden border-2 border-[#f6f3ea]/80 bg-[#15171f] p-6 sm:min-h-48 transition-all duration-300 hover:-translate-y-2 sm:p-8 ${team.className}`}
            style={{
              boxShadow: `6px 6px 0 ${team.color}`,
            }}
          >
            {/* Decorative orbit */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border transition-transform duration-700 group-hover:scale-125"
              style={{ borderColor: `${team.color}55` }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 h-24 w-24 rounded-full border border-dashed transition-transform duration-700 group-hover:-rotate-45"
              style={{ borderColor: `${team.color}75` }}
            />

            {/* Decorative dot */}
            <span
              aria-hidden="true"
              className="absolute right-14 top-9 h-3 w-3 rounded-full transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-2"
              style={{ backgroundColor: team.color }}
            />

            <div className="relative z-10 flex h-full flex-col justify-between gap-8">
              <h3 className="text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl">
                {team.name}
                <span style={{ color: team.color }}>.</span>
              </h3>

              {team.members.length > 0 && (
                <ul className="space-y-2">
                  {team.members.map((member) => (
                    <li
                      key={member}
                      className="text-lg font-medium text-[#f6f3ea]/80"
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
