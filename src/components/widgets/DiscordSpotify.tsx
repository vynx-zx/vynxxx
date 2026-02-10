"use client";

import { useEffect, useState } from "react";

const DISCORD_USER_ID = "1358633687222321233";

type SpotifyData = {
  song: string;
  artist: string;
  album_art_url: string;
};

export default function DiscordSpotify() {
  const [spotify, setSpotify] = useState<SpotifyData | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(
          `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`
        );
        const json = await res.json();

        if (json.success && json.data?.listening_to_spotify) {
          setSpotify(json.data.spotify as SpotifyData);
        } else {
          setSpotify(null);
        }
      } catch (error) {
        console.error("Lanyard error:", error);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!spotify) return null;

  return (
    <div className="flex items-center gap-4 rounded-xl bg-black/40 backdrop-blur-md p-4 text-white">
      <img
        src={spotify.album_art_url}
        alt={spotify.song}
        className="h-14 w-14 rounded-md"
      />

      <div className="min-w-0">
        <p className="text-sm opacity-70">Listening on Spotify</p>
        <p className="font-semibold truncate">{spotify.song}</p>
        <p className="text-sm opacity-80 truncate">{spotify.artist}</p>
      </div>
    </div>
  );
}
