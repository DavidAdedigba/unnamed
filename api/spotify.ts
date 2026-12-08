
// const TOKEN_URL = "https://accounts.spotify.com/api/token";
// const NOW_PLAYING_URL = "https://api.spotify.com/v1/me/player/currently-playing"

// async function getAccessToken(): Promise<string> {
    
    
//     const res = await fetch(TOKEN_URL, {
//         method: "POST",
//         headers: {
//             Authorization: `Basic ${}`,
//             "Content-Type": "application/x-www-form-urlencoded",
//         },
//         body: new URLSearchParams({
//             grant_type: "refresh_token",
//             refresh_token: process.env.SPOTIFY_REFRESH_TOKEN!
//         }),
//         cache: "no-store"
//     });

//     const data = await res.json()
//     return data.access_token
// }

// export async function GET() {

//     const accessToken = await getAccessToken()

//     const res = await fetch(NOW_PLAYING_URL, {
//         headers: { Authorization: `Bearer ${accessToken}`},
//         cache: "no-store"
//     })

//     if(res.status === 204 || res.status >= 400) {
//         return Response.json({ isPlaying:false })
//     }

//     const song = await res.json()

//     //PODCASTS AND ADS HAVE NO TRACK ITEM
//     if(song.currently_playing_type !== "track" || !song.item) {
//         return Response.json({ isPLaying:false })
//     }

//     return Response.json({
//         isPlaying: song.is_playing,
//         title: song.item.name,
//         artist: song.item.artists.map((a: { name: string }) => a.name).join(", "),
//         album: song.item.album.name,
//         albumImageUrl: song.item.album.images[0]?.url,
//         songUrl: song.item.external_urls.spotify
//     })
// }


import type { VercelRequest, VercelResponse } from "@vercel/node";

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_URL = "https://api.spotify.com/v1/me/player/currently-playing";

async function getAccessToken(): Promise<string> {
  const basic = Buffer.from(
    `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: process.env.SPOTIFY_REFRESH_TOKEN!,
    }),
  });

  const data = await res.json();
  return data.access_token;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const accessToken = await getAccessToken();

  const spotifyRes = await fetch(NOW_PLAYING_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  // 204 = nothing playing; 4xx/5xx = something went wrong
  if (spotifyRes.status === 204 || spotifyRes.status >= 400) {
    return res.status(200).json({ isPlaying: false });
  }

  const song = await spotifyRes.json();

  // Podcasts and ads have no track item
  if (song.currently_playing_type !== "track" || !song.item) {
    return res.status(200).json({ isPlaying: false });
  }

  res.setHeader("Cache-Control", "s-maxage=10, stale-while-revalidate=5");
  return res.status(200).json({
    isPlaying: song.is_playing,
    title: song.item.name,
    artist: song.item.artists.map((a: { name: string }) => a.name).join(", "),
    album: song.item.album.name,
    albumImageUrl: song.item.album.images[0]?.url,
    songUrl: song.item.external_urls.spotify,
  });
}