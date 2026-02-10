"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { SpotifyPlayer } from "@/types";

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function SpotifyWidget({ className }: { className?: string }) {
  const [spotifyPlayer, setSpotifyPlayer] = useState<SpotifyPlayer | null>(null);
  const [progressMs, setProgressMs] = useState(0);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchSpotifyPlayer = async () => {
      try {
        const response = await fetch("/api/spotify/player");
        const data = await response.json();
        setSpotifyPlayer(data);

        if (progressInterval.current) {
          clearInterval(progressInterval.current);
        }

        if (data?.isPlaying && data?.item) {
          setProgressMs(data.progress_ms);

          progressInterval.current = setInterval(() => {
            setProgressMs((prev) => {
              if (prev + 1000 >= data.duration_ms) {
                clearInterval(progressInterval.current!);
                fetchSpotifyPlayer();
                return data.duration_ms;
              }
              return prev + 1000;
            });
          }, 1000);
        }
      } catch (error) {
        console.error("Error fetching Spotify data:", error);
      }
    };

    fetchSpotifyPlayer();
    const fetchInterval = setInterval(fetchSpotifyPlayer, 30000);

    return () => {
      clearInterval(fetchInterval);
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, []);

  const progressPercentage =
    spotifyPlayer && spotifyPlayer.duration_ms
      ? (progressMs / spotifyPlayer.duration_ms) * 100
      : 0;

  const isPlaying = spotifyPlayer?.isPlaying;

  return (
    <div
      className={cn(
        "w-full sm:w-auto bg-foreground/5 rounded-lg border border-foreground/10 p-2 relative overflow-hidden cursor-pointer",
        className
      )}
      onClick={() => {
        if (spotifyPlayer?.item?.external_urls?.spotify) {
          window.open(
            spotifyPlayer.item.external_urls.spotify,
            "_blank"
          );
        }
      }}
    >
      {/* Progress Bar */}
      {isPlaying && (
        <div
          className="absolute bottom-0 left-0 h-1 bg-foreground/60 transition-all"
          style={{ width: `${progressPercentage}%` }}
        />
      )}

      <div className="flex items-center gap-2">
        <Image
          src={
            spotifyPlayer?.item?.album?.images[0]?.url ||
            "https://github.com/vynx-zx.png"
          }
          alt="Spotify Album"
          width={34}
          height={34}
          className="rounded-lg"
        />

        <div className="flex flex-col px-2 min-w-0">
          <span className="text-[8px] lg:text-sm font-medium text-foreground/60">
            Listening to
          </span>

          <marquee
            className="text-[8px] w-16 lg:w-20 lg:text-sm font-medium text-foreground/80"
            scrollamount={5}
          >
            {spotifyPlayer?.item
              ? `${spotifyPlayer.item.artists[0].name} - ${spotifyPlayer.item.name}`
              : "Not playing"}
          </marquee>

          {/* ⏱ Time */}
          {isPlaying && (
            <div className="flex justify-between text-[8px] opacity-60 mt-0.5">
              <span>{formatTime(progressMs)}</span>
              <span>{formatTime(spotifyPlayer.duration_ms)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
