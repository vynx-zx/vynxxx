"use client";

export default function HeroVideo() {
  return (
    <section className="hero-video">
      {/* Background Video */}
      <video
        className="hero-video-bg"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/sukuna.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">
        <h1>Vynx</h1>
        <p>Portfolio — Be a strong builder</p>
      </div>
    </section>
  );
}
