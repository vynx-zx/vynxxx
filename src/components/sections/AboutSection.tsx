export default function AboutSection() {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="h-[4px] w-[20px] bg-foreground/20 my-3 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold">About Me</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 text-foreground/80">
        <p className="text-base sm:text-lg leading-relaxed">
             I’m an 18-year-old self-taught developer, editor and student driven by curiosity and creativity.
          My work spans coding, web design, and editing, with a focus on simplicity and efficiency.
          As a gamer, I value smooth performance, clean visuals, and immersive user experiences.
          I’m constantly evolving my skill set and building projects that blend logic with design.
        </p>
        <p className="text-base sm:text-lg leading-relaxed">
          My current focus lies in mastering low-level programming and pushing
          the boundaries of web development. I&apos;m always eager to embrace
          new challenges and technologies.
        </p>
      </div>
    </section>
  );
}
