'use client';

import { useEffect, useState } from 'react';

// Thank-you recap with the video from the Dec 12, 2026 Community Christmas
// Caroling Celebration. Hides itself automatically after the Christmas season.
const HIDE_AFTER = new Date('2027-01-11T00:00:00');

const VIDEO_SRC = '/videos/christmas-caroling-2026.mp4';
const POSTER_SRC = '/images/events/christmas-caroling-2026-video-poster.jpg';

export default function ChristmasCarolingRecap() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (new Date() >= HIDE_AFTER) setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <section
      aria-labelledby="caroling-recap-heading"
      className="relative overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(ellipse at top, #b3122a 0%, #7a0b1c 55%, #4a0611 100%)',
      }}
    >
      {/* Soft sparkle texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #f5d47a 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Gold rule top and bottom */}
      <div aria-hidden className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#b8862b] via-[#f5d47a] to-[#b8862b]" />
      <div aria-hidden className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#b8862b] via-[#f5d47a] to-[#b8862b]" />

      <div className="relative max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <p className="uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold text-[#f5d47a] mb-3">
            Celebrating Jesus &middot; The Reason for the Season
          </p>
          <h2
            id="caroling-recap-heading"
            className="font-serif text-4xl lg:text-5xl font-bold leading-tight mb-4"
          >
            Community Christmas{' '}
            <span className="text-[#f5d47a]">Caroling Celebration</span>
          </h2>
          <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
            Enjoy this video highlighting our beautiful Community Christmas Caroling Celebration!
          </p>
        </div>

        {/* Video */}
        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden ring-4 ring-[#f5d47a]/70 shadow-2xl bg-black">
          <video
            className="w-full aspect-video"
            controls
            playsInline
            preload="none"
            poster={POSTER_SRC}
            aria-label="Video highlights from the Community Christmas Caroling Celebration, featuring Go Tell It on the Mountain"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
            Your browser does not support embedded video.{' '}
            <a href={VIDEO_SRC} className="underline">Download the video</a>.
          </video>
        </div>

        {/* Message */}
        <div className="max-w-3xl mx-auto mt-10 text-center space-y-5 text-white/90 leading-relaxed lg:text-lg">
          <p>
            The Albion Ministerial Association, in collaboration with the NAACP, extends
            heartfelt gratitude to everyone who participated, attended, and supported this
            wonderful celebration, uniting the churches and community of Albion in worship,
            fellowship, and love.
          </p>
          <p>
            Thank you for making this celebration a great success. May God bless you all, and
            may you have a joyous and blessed Christmas season!
          </p>
          <blockquote className="font-serif text-xl lg:text-2xl text-[#f5d47a] pt-2">
            &ldquo;For unto us a child is born, unto us a son is given&rdquo;
            <footer className="text-sm lg:text-base text-white/75 font-sans mt-2">Isaiah 9:6</footer>
          </blockquote>
          <p className="text-xs text-white/60 italic pt-4">
            Music disclaimer: We do not own the rights to the songs performed in this video.
          </p>
        </div>
      </div>
    </section>
  );
}
