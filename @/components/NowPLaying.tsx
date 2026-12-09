import { useEffect,useState } from "react";
import { motion } from "motion/react"

import GoLink from "../components/marginalia/GoLink"

interface NowPlayingData {
  isPlaying:boolean;
  title?:string;
  artists?:string;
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
        console.log(data?.artists)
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
      className="flex flex-col gap-1"
    >

      {/* <motion.div
        className="bg-(--accent-bg) w-25 md:w-35 lg:w-50 flex items-start gap-2.5 py-2 px-1 rounded-[3px]"
      >
        <div className="size-10 rounded-full overflow-hidden">
          <img src={data.albumImageUrl} alt={data.album} className="size-full" />
        </div>
        <div className="w-4/6">
            <h4 className=" text-(--text-h)">{data.title}</h4>
            <p className="text-(--text)">{data.artists}</p>
        </div>
      </motion.div> */}

      <div className="w-25 md:w-35 lg:w-50 flex gap-1">
        {/* <div className="size-4 bg-green-400 rounded-full" /> */}
        <span className="text-[12px]">{data.title}</span>
      </div>

      <div className="relative">

        <div className="size-25 md:size-35 lg:size-50 relative z-10 rounded-[3px] overflow-hidden">
          <img src={data.albumImageUrl} alt={data.album} className=" size-full" />
        </div>

        <motion.div 
          className="bg-black size-25 md:size-35 lg:size-50 absolute top-0 left-5 rounded-full animate-spin" 
        />
      </div>
    </GoLink>
  )
}