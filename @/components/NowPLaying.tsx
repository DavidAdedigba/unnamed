import { useEffect,useState } from "react";
import { motion } from "motion/react"

import GoLink from "../components/marginalia/GoLink"

interface NowPlayingData {
  isPlaying:boolean;
  title?:string;
  artist?:string;
  album?:string;
  albumImageUrl?:string;
  songUrl?:string;
}

export default function NowPlaying() {

  const [ data,setData ] = useState<NowPlayingData | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/spotify")
        setData(await res.json())
      } catch {
        setData({ isPlaying:false })
      }
    }

    load();
    const id = setInterval(load,10000)
    return () => clearInterval(id)
  }, [])

  if(!data || !data.isPlaying) {
    return (
      <></>
    )
  }

  return (

    <GoLink
      href={data.songUrl ?? ""}
      label="Currently playing"
      className="flex flex-col gap-1 group relative"
    >

      <motion.div
        className="bg-(--accent-bg) w-25 md:w-35 lg:w-50 flex items-start gap-2.5 py-2 px-1 rounded-[3px]"
      >
        <div className="size-10 hidden md:block rounded-full overflow-hidden">
          <img src={data.albumImageUrl} alt={data.album} className="size-full" />
        </div>
        <div className="w-5/6 min-w-0">
            <h4 className="@container overflow-hidden whitespace-nowrap text-(--text-h)">
              <span className="marquee-music">{data?.title}</span>
            </h4>
            <p className="@container overflow-hidden whitespace-nowrap">
              <span className="marquee-music">{data.artist}</span>
            </p>
        </div>
      </motion.div>

      <div className="relative">

        <div className="size-25 md:size-35 lg:size-50 relative z-10 rounded-[3px] overflow-hidden">
          <img src={data.albumImageUrl} alt={data.album} className=" size-full" />
        </div>

        <motion.div
          className="size-25 md:size-35 lg:size-50 absolute top-0 left-5 rounded-full shadow-lg transition-transform duration-300 group-hover:translate-x-10 group-hover:animate-spin ease-in-out"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.18) 30deg, transparent 80deg, transparent 180deg, rgba(255,255,255,0.18) 210deg, transparent 260deg), repeating-radial-gradient(circle, #0a0a0a 0px, #0a0a0a 2px, #1a1a1a 3px, #0a0a0a 4px)",
          }}
        >
          {/* album art label */}
          <img
            src={data.albumImageUrl}
            alt=""
            className="absolute inset-0 m-auto size-1/3 rounded-full object-cover"
          />
          {/* spindle hole */}
          <span className="absolute inset-0 m-auto size-2 rounded-full bg-black ring-2 ring-neutral-700" />
        </motion.div>
      </div>
    </GoLink>
  )
}