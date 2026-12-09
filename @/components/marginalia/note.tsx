// import { useEffect, useState } from "react";

// type NowPlayingData = {
//   isPlaying: boolean;
//   title?: string;
//   artist?: string;
//   album?: string;
//   albumImageUrl?: string;
//   songUrl?: string;
// };

// export default function NowPlaying() {
//   const [data, setData] = useState<NowPlayingData | null>(null);

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await fetch("/api/spotify");
//         setData(await res.json());
//       } catch {
//         setData({ isPlaying: false });
//       }
//     }

//     load();
//     const id = setInterval(load, 30000);
//     return () => clearInterval(id);
//   }, []);

//   if (!data || !data.isPlaying) {
//     return <p>Not playing anything right now</p>;
//   }

//   return (
//     <a
//       href={data.songUrl}
//       target="_blank"
//       rel="noreferrer"
//       style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "inherit" }}
//     >
//       <img src={data.albumImageUrl} alt={data.album} width={64} height={64} />
//       <div>
//         <p style={{ margin: 0, fontWeight: 600 }}>{data.title}</p>
//         <p style={{ margin: 0, opacity: 0.7 }}>{data.artist}</p>
//       </div>
//     </a>
//   );
// }