export default function ExperienceSection() {
  return (
    <section id="experience" className="space-y-10">
      {/* Section Heading */}
      <div className="text-sm uppercase tracking-widest text-foreground/50">
        EXPERIENCE
      </div>

      {/* Timeline */}
      <div className="space-y-10">
        {/* Item 1 */}
        <div className="grid grid-cols-[110px_1fr] gap-6">
          <span className="text-sm text-foreground/40">
            2025 — Present
          </span>

          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Self-Taught Developer{" "}
              <span className="text-foreground/50 font-normal">
                at Building in Public
              </span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-foreground/60 max-w-xl">
              Learning web development by building real projects from scratch
              and documenting the journey.
            </p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="grid grid-cols-[110px_1fr] gap-6">
          <span className="text-sm text-foreground/40">
            2024 — Present
          </span>

          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Video Editor & Thumbnail Designer{" "}
              <span className="text-foreground/50 font-normal">
                at Freelance
              </span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-foreground/60 max-w-xl">
              Editing videos, designing thumbnails, and building visual content
              while developing creative and technical skills.
            </p>
          </div>
        </div>

        {/* Item 3 */}
        <div className="grid grid-cols-[110px_1fr] gap-6">
          <span className="text-sm text-foreground/40">
            2025 — Present
          </span>

          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Physics · Chemistry · Mathematics{" "}
              <span className="text-foreground/50 font-normal">
                at AHSEC Science Student
              </span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-foreground/60 max-w-xl">
              Focused on mastering core science subjects while building skills
              in coding, AI/ML, and technology alongside studies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
