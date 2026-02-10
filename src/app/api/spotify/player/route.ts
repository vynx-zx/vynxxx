import { NextResponse } from "next/server";

const DISCORD_USER_ID = "1358633687222321233";

export async function GET() {
  try {
    const res = await fetch(
      `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`,
      { cache: "no-store" }
    );

    const json = await res.json();

    if (!json.success || !json.data?.listening_to_spotify) {
      return NextResponse.json({ isPlaying: false });
    }

    const s = json.data.spotify;

    // 👇 FAKE SPOTIFY API RESPONSE
    return NextResponse.json({
      isPlaying: true,
      item: {
        name: s.song,
        artists: s.artist.split(";").map((a: string) => ({ name: a.trim() })),
        album: {
          name: s.album,
          images: [
            { url: s.album_art_url },
            { url: s.album_art_url },
            { url: s.album_art_url },
          ],
        },
        external_urls: {
          spotify: `https://open.spotify.com/track/${s.track_id}`,
        },
      },
      progress_ms: Date.now() - s.timestamps.start,
      duration_ms: s.timestamps.end - s.timestamps.start,
    });
  } catch (err) {
    return NextResponse.json({ isPlaying: false });
  }
}
