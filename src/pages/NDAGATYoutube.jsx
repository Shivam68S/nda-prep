import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaPlay, FaExternalLinkAlt, FaListUl } from "react-icons/fa";
import { title } from "framer-motion/client";

// ─────────────────────────────────────────────────────────────────────────────
//  DEVELOPER CONFIG — paste full YouTube URL into each `url` field
// ─────────────────────────────────────────────────────────────────────────────
const SUBJECTS = [
  {
    name: "English",
    icon: "📖",
    videos: [
      { title: "Playlist -1",                       url: "https://youtube.com/playlist?list=PLhrq-fv7kVgfhGx3IgHV8VfHF-HIsGFZ4&si=jPSaKweJlBcurgdP", duration: "23:20:00" },
      { title: "Playlist -2",                       url: "https://youtube.com/playlist?list=PLIj-zSSZusIkrn25Cn9oitMa3ZULTJwFs&si=rj9i5B0QE5rPo3uA", duration: "13:02:00" },
      { title: "Playlist -3",                       url: "https://youtube.com/playlist?list=PLFOZ-AyrgopAhNZpzW672mZPweNW4L1y2&si=uu3VL7GSLNoTJhlp", duration: "19:18:23" },
      { title: "Question Practice -1",              url: "https://www.youtube.com/live/MJuqr9BVSxg?si=XO7OQC2iXOELByPr",                              duration: "2:12:15"  },
      { title: "Question Practice -2",              url: "https://www.youtube.com/live/ti5ocxzPrQM?si=H4V5PqIgXnB7RnfC",                              duration: "1:59:04"  },
      { title: "Question Practice -3",              url: "https://www.youtube.com/live/siYHL_RQCrg?si=voHYOtRe-dJ2bQEa",                              duration: "2:16:41"  },
      { title: "Question Practice -4",              url: "https://www.youtube.com/live/aFfq-XvMwVI?si=TJ3ShAxlfCBb3QUF",                              duration: "2:04:42"  },
      { title: "Question Practice -5",              url: "https://www.youtube.com/live/yeTiWCi_3qs?si=0K7KSRapQIbQPdX7",                              duration: "2:19:00"  },
      { title: "Question Practice -6",              url: "https://www.youtube.com/live/Yy9YXbH_7so?si=6pOo4z9mt7n_YhFO",                              duration: "5:35:38"  },
      { title: "Question Practice -7",              url: "https://www.youtube.com/live/90hru9oPhxE?si=Pmew3cayT7-3MI-f",                              duration: "8:18:24"  },
      { title: "Question Practice -8",              url: "https://www.youtube.com/live/S-SIBt6Jpb8?si=ouqHwFrCmuPcUVRP",                              duration: "2:07:31"  },
      { title: "66 Most Expected Rule of English",  url: "https://www.youtube.com/live/vxPiAmi9kys?si=syeHbXnCc3jgRk7L",                             duration: "5:02:52"  },
      { title: "101 Most Expected Rule of English", url: "https://www.youtube.com/live/mgoEuwxZ_3U?si=nCPmgQEgZJjNF51u",                             duration: "6:02:52"  },
    ],
  },
  {
    name: "Physics",
    icon: "⚛️",
    videos: [
      { title: "ONE SHORT -1",          url: "https://www.youtube.com/live/6DldXBH5aLI?si=cBWUEAkoa_napExl",  duration: "7:32:22" },
      { title: "ONE SHORT -2",          url: "https://www.youtube.com/live/TNeIxxs9qls?si=4yQZUpJqyMzYJVm9", duration: "7:56:35" },
      { title: "ONE SHORT -3",          url: "https://youtu.be/or9uRIA4OXc?si=BCUOKK3Ih-Z8Y3mG",             duration: "4:39:52" },
      { title: "Practice Questions -1", url: "https://www.youtube.com/live/E1yO4A7kgaA?si=pHxxBr7vGrd-PSAp", duration: "1:59:00" },
      { title: "Practice Questions -2", url: "https://www.youtube.com/live/2BpCq1IGjjQ?si=9NYLMosQr0MwRmlk", duration: "2:00:43" },
    ],
  },
  {
    name: "Chemistry",
    icon: "🧪",
    videos: [
      { title: "ONE SHORT -1", url: "https://www.youtube.com/live/xDiHgcolkUI?si=T0BP03fGM2C6rJPg", duration: "11:39:04" },
      { title: "ONE SHORT -2", url: "https://youtu.be/bw0bTTIBQkM?si=o39Sa1rtVE1Bz7g3",             duration: "6:14:00"  },
      { title: "ONE SHORT -3", url: "https://www.youtube.com/live/FYkfbiW4VWc?si=QL5YbjisLyeTWVr_", duration: "7:30:50"  },
      { title: "Question Practice ", url: "https://www.youtube.com/live/34Krrfgb0Nc?si=0WwoHqh2sH1_KDuQ", duration: "1:56:16"  },
    ],
  },
  {
    name: "Biology",
    icon: "🧬",
    videos: [
      { title: "SHORT PLAYLIST", url: "https://youtube.com/playlist?list=PL3GPMkAAmt1eZJEsbqZ9Fkag1FpByyxw1&si=nVMk3p_qoUa2kzX4", duration: "16:30:02" },
      { title: "ONE SHORT -1",   url: "https://www.youtube.com/live/_DCBlDAItaM?si=F1NRozSPylHnpKvf",                              duration: "11:33:48" },
      { title: "ONE SHORT -2",   url: "https://youtu.be/F1ELWVRYaFs?si=mgG7cIlsvBZ_BPrI",                                          duration: "5:18:36"  },
      { title: "ONE SHORT -3",   url: "https://youtu.be/0sL272ogMIo?si=Tb-X6d0j5_d_6Y-I",                                          duration: "7:32:22"  },
      { title: "ONE SHORT -4",   url: "https://www.youtube.com/live/TB9zo6x9oMU?si=OSQEDpfLmMKJrH_0",                              duration: "4:02:16"  },
      { title: "ONE SHORT -5",   url: "https://www.youtube.com/live/H5fDziklUss?si=OEbmij6rHbNreqCo",                              duration: "3:41:29"  },
      { title: "ONE SHORT -6",   url: "https://www.youtube.com/live/GRMs2Z__QK0?si=uA-7GWAwrZ-oI-7V",                              duration: "3:31:00"  },
      { title: "ONE SHORT -7",   url: "https://www.youtube.com/live/7upYSNpk8I4?si=10ltPyMGEK8ijzWm",                              duration: "8:46:51"  },
      { title: "ONE SHORT -8",   url: "https://www.youtube.com/live/FuEf9w176M8?si=FNa1pIfgoFLNchU5",                              duration: "11:52:58" },
    ],
  },
  {
    name: "SCIENCE (QUESTION PRACTICE)",
    icon: "⌬ ⚛︎⚕",
    videos: [
      { title: "ONE SHORT -1", url: "https://www.youtube.com/live/taMaBNv6TlI?si=uWPFqVxNbUWYR5T9", duration: "11:32:04" },
      { title: "ONE SHORT -2", url: "https://www.youtube.com/live/IrmzHWBR4LI?si=5vkvNCFIKxY9aBbL", duration: "4:50:57"  },
    ],
  },
  {
    name: "Geography",
    icon: "🌍",
    videos: [
      { title: "Physical Geography",           url: "https://www.youtube.com/live/h0-sVrL6PU8?si=7RbiWbc-_eTPp8Wu",                                   duration: "11:50:58" },
      { title: "Physical Geography (Another)", url: "https://youtu.be/BscNGdvjd1k?si=x7D5xP9t6NINr6OE",                                               duration: "12:38:17" },
      { title: "Indian Geography",             url: "https://www.youtube.com/live/M_9gC7nSlJw?si=IAwMOpz8G555GEpc",                                   duration: "11:34:54" },
      { title : "Physical & World Geography",  url: "https://www.youtube.com/live/kACLDi-lzXw?si=eKUJPbAtj7IRKFTf",                                   duration: "6:07:01" },
      { title: "Playlist",                     url: "https://youtube.com/playlist?list=PLhrq-fv7kVgc7CmGbGgS4ouvdMNIGMFcd&si=3bht5bcHfYooq-_4",      duration: "31:02:00" },
      { title: "Question Practice -1",         url: "https://www.youtube.com/live/l5zzr5JLVv4?si=SFmX-RsLLBGxMobf",                                   duration: "4:23:19"  },
      { title: "Question Practice -2",         url: "https://www.youtube.com/live/fK3r5gfZxn8?si=pGXnqzyzAMk5tdzX",                                   duration: "5:20:06"  },
      { title: "Question Practice -3",         url: "https://www.youtube.com/live/35vksRlXhmQ?si=3PwzQXSHlEl0CH5z",                                   duration: "3:29:16"  },
      { title: "Question Practice (Playlist)", url: "https://youtube.com/playlist?list=PLFOZ-AyrgopD1wLpd0MFe0QicAsHn86SW&si=lwEdY4kBZDeckOpM",      duration: "20:00:00" },
      
    ],
  },
  {
    name: "History",
    icon: "🏛️",
    videos: [
      { title: "Ancient History", url: "https://www.youtube.com/live/fPTfeIZhlyc?si=1hzf7Gkf7Kp1NPlz", duration: "8:19:00" },
      { title: "Medieval History", url: "https://www.youtube.com/live/jcPN--BMHZY?si=c9eYNRD3ZGxIvjja", duration: "10:14:38" },
      { title: "Modern History",  url: "https://www.youtube.com/live/_-LXbw4MgtA?si=EilQ0ad1n2D56a7t", duration: "9:04:32" },
      { title: "Important Things",   url: "https://www.youtube.com/live/gW3AkblxqqQ?si=0cubGIXJ6zysTvc2", duration: "5:28:50" },
      { title: "Question Practice", url: "https://youtube.com/playlist?list=PLFOZ-AyrgopDeJ1ZIK7PufKsLf490NjGW&si=0er4KXC0OkJCwO6-", duration: "13:00:00" },
    ],
  },
  {
    name: "Polity",
    icon: "🏛️",
    videos: [
        { title: "One Short -1", url: "https://www.youtube.com/live/BLSld7MsxPY?si=P6B_G2AOGyxh-nlM", duration: "4:13:32" },
        { title: "One Short -2", url: "https://www.youtube.com/live/Vj3EwwGJteI?si=FDeyxPyD2rKoos3t", duration: "4:02:47" },
        { title: "Playlist ", url: "https://youtube.com/playlist?list=PLhrq-fv7kVgcZnap91_vLd60KJPZpIAqe&si=DSK5wdujjJYQNLM7", duration: "12:00:00" },
        { title: "One short -3", url: "https://youtu.be/XADoeYegsBw?si=Ni6b2k8mCkNrXNFs", duration: "5:09:57" },

    ],
  },
  {
    name: "Economics",
    icon: "💹",
    videos: [
      { title: "One Short", url: "https://youtu.be/g0X75Ab-6-o?si=sIJthTA-slzbuXUO", duration: "9:33:52" },
    ],
  },
];
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
//  URL PARSER
//  Returns { videoId, playlistId, isPlaylist }
//  Handles: watch?v=  |  /live/ID  |  youtu.be/ID  |  playlist?list=
// ─────────────────────────────────────────────────────────────────────────────
function parseYouTubeUrl(url) {
  if (!url) return { videoId: null, playlistId: null, isPlaylist: false };
  try {
    const parsed = new URL(url);
    const host   = parsed.hostname.replace("www.", "");

    // youtu.be/<id>
    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("?")[0].trim();
      return { videoId: id || null, playlistId: null, isPlaylist: false };
    }

    // /live/<id>
    if (parsed.pathname.startsWith("/live/")) {
      const id = parsed.pathname.replace("/live/", "").split("?")[0].trim();
      return { videoId: id || null, playlistId: null, isPlaylist: false };
    }

    // /playlist?list=<id>
    if (parsed.pathname === "/playlist") {
      const listId = parsed.searchParams.get("list");
      return { videoId: null, playlistId: listId || null, isPlaylist: true };
    }

    // watch?v=<id>  (may also have list= for playlist-videos)
    const v    = parsed.searchParams.get("v");
    const list = parsed.searchParams.get("list");
    if (v) return { videoId: v, playlistId: list || null, isPlaylist: false };

    return { videoId: null, playlistId: null, isPlaylist: false };
  } catch {
    return { videoId: null, playlistId: null, isPlaylist: false };
  }
}

// Build a direct thumbnail URL for a video ID (maxresdefault → hqdefault fallback)
const thumbUrl = (id, quality = "hqdefault") =>
  `https://img.youtube.com/vi/${id}/${quality}.jpg`;

// Per-subject gradient colours used as card accent and fallback banner
const SUBJECT_GRADIENTS = [
  "from-red-400 to-orange-400",
  "from-blue-500 to-indigo-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-teal-500",
  "from-yellow-500 to-orange-500",
  "from-pink-500 to-rose-500",
  "from-teal-500 to-cyan-500",
  "from-indigo-500 to-violet-500",
];

// ─────────────────────────────────────────────────────────────────────────────
//  PLAYLIST THUMBNAIL FETCHER
//  Uses YouTube's free oEmbed endpoint (no API key needed) to get the thumbnail
//  of the first video of a playlist.
// ─────────────────────────────────────────────────────────────────────────────
function usePlaylistThumbnail(playlistId) {
  const [thumb, setThumb] = useState(null);

  useEffect(() => {
    if (!playlistId) return;

    // oEmbed returns thumbnail_url for the playlist's representative video
    const oembed = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/playlist?list=${playlistId}`
    )}&format=json`;

    fetch(oembed)
      .then((r) => r.json())
      .then((data) => {
        if (data?.thumbnail_url) setThumb(data.thumbnail_url);
      })
      .catch(() => {
        // oEmbed failed — thumb stays null, fallback banner will show
      });
  }, [playlistId]);

  return thumb;
}

// ─────────────────────────────────────────────────────────────────────────────
//  THUMBNAIL COMPONENT
//  • Normal video / live stream → img.youtube.com thumbnail
//  • Playlist → oEmbed thumbnail (fetched once, cached in state)
//  • Any failure → gradient fallback banner
// ─────────────────────────────────────────────────────────────────────────────
function VideoThumbnail({ url, title, subjectIndex, onClick }) {
  const { videoId, playlistId, isPlaylist } = parseYouTubeUrl(url);
  const [imgError, setImgError] = useState(false);
  const playlistThumb = usePlaylistThumbnail(isPlaylist ? playlistId : null);

  const gradient = SUBJECT_GRADIENTS[subjectIndex % SUBJECT_GRADIENTS.length];

  // Decide what src to use
  let src = null;
  if (!isPlaylist && videoId && !imgError) {
    src = thumbUrl(videoId);            // direct CDN — instant, no fetch
  } else if (isPlaylist && playlistThumb && !imgError) {
    src = playlistThumb;                // oEmbed result
  }

  const showFallback = !src;

  return (
    <div className="relative w-full h-[180px] overflow-hidden">

      {/* ── Real thumbnail (video or playlist) ── */}
      {!showFallback && (
        <img
          src={src}
          alt={title}
          className="w-full h-[180px] object-cover"
          onError={() => setImgError(true)}
        />
      )}

      {/* ── Fallback banner (while loading or on error) ── */}
      {showFallback && (
        <div className={`w-full h-[180px] bg-gradient-to-br ${gradient}
          flex flex-col items-center justify-center gap-3`}>
          {isPlaylist
            ? <FaListUl className="text-white text-4xl opacity-85" />
            : <FaPlay   className="text-white text-4xl opacity-75" />}
          <span className="text-white text-xs font-semibold px-4 text-center leading-snug opacity-90">
            {isPlaylist
              ? playlistId ? "Loading playlist…" : "YouTube Playlist"
              : title}
          </span>
        </div>
      )}

      {/* ── Playlist badge overlay ── */}
      {isPlaylist && !showFallback && (
        <div className="absolute top-2 left-2 flex items-center gap-1.5
          bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded-full">
          <FaListUl className="text-[10px]" />
          PLAYLIST
        </div>
      )}

      {/* ── Hover overlay (always shown) ── */}
      <div
        onClick={onClick}
        className="absolute inset-0 flex items-center justify-center
          bg-black/40 opacity-0 group-hover:opacity-100 transition cursor-pointer"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="bg-red-500 p-4 rounded-full text-white text-xl shadow-lg">
            <FaPlay />
          </div>
          <span className="text-white text-xs font-semibold flex items-center gap-1">
            <FaExternalLinkAlt className="text-[10px]" />
            {isPlaylist ? "Open Playlist" : "Watch on YouTube"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
function VideoLectures() {
  const [search,    setSearch]    = useState("");
  const [completed, setCompleted] = useState({});
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("nda-video-progress") || "null");
    if (saved) setCompleted(saved);
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const openYouTube = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const toggleComplete = (title) => {
    const updated = { ...completed, [title]: !completed[title] };
    setCompleted(updated);
    localStorage.setItem("nda-video-progress", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen relative overflow-hidden px-6 py-20
      bg-gradient-to-br
      from-red-50 via-white to-red-100
      dark:from-gray-950 dark:via-gray-900 dark:to-black">

      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-red-400/20 blur-[160px] rounded-full -top-40 -left-40" />
      <div className="absolute w-[500px] h-[500px] bg-pink-400/20 blur-[150px] rounded-full bottom-0 right-0" />
      <div className="absolute w-[400px] h-[400px] bg-orange-400/20 blur-[130px] rounded-full top-1/2 left-1/3" />

      {/* Title */}
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold
          bg-gradient-to-r
          from-red-500 via-pink-500 to-orange-500
          dark:from-red-400 dark:via-pink-400 dark:to-orange-400
          bg-clip-text text-transparent">
          🎥 NDA GAT Video Library
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
          Curated concept lectures for NDA aspirants
        </p>
      </div>

      {/* Search */}
      <div className="flex justify-center mb-20">
        <input
          type="text"
          placeholder="Search lectures..."
          onChange={(e) => setSearch(e.target.value)}
          className="w-[420px] px-6 py-4 rounded-full
            bg-white/70 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-white/40 dark:border-gray-700
            shadow-lg outline-none
            text-gray-800 dark:text-white
            focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* SUBJECTS */}
      {SUBJECTS.map((subject, subjectIndex) => {

        const filtered = subject.videos.filter((v) =>
          v.title.toLowerCase().includes(search.toLowerCase())
        );

        if (filtered.length === 0) return null;

        return (
          <div key={subjectIndex} className="mb-20 relative z-10">

            <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white flex items-center gap-3">
              <span className="text-3xl">{subject.icon}</span>
              {subject.name}
            </h2>

            <div className="flex gap-8 overflow-x-auto pb-4">

              {/* Skeleton loaders */}
              {loading && [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="min-w-[330px] h-[300px] bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl"
                />
              ))}

              {/* Video cards */}
              {!loading && filtered.map((video, i) => {
                const { isPlaylist } = parseYouTubeUrl(video.url);

                return (
                  <motion.div
                    whileHover={{ scale: 1.07 }}
                    key={i}
                    className="group relative min-w-[330px]
                      bg-white/70 dark:bg-gray-800/60
                      backdrop-blur-xl
                      border border-white/30 dark:border-gray-700
                      rounded-2xl shadow-xl overflow-hidden
                      cursor-pointer transition duration-300"
                  >
                    {/* Thumbnail */}
                    <VideoThumbnail
                      url={video.url}
                      title={video.title}
                      subjectIndex={subjectIndex}
                      onClick={() => openYouTube(video.url)}
                    />

                    <div className="p-6">
                      {/* Title */}
                      <h3
                        onClick={() => openYouTube(video.url)}
                        className="font-semibold text-lg mb-3 text-gray-800 dark:text-white
                          hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      >
                        {video.title}
                      </h3>

                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-500">⏱ {video.duration}</p>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-xs font-semibold
                            text-red-500 hover:text-red-600
                            dark:text-red-400 dark:hover:text-red-300
                            transition-colors"
                        >
                          <FaExternalLinkAlt className="text-[10px]" />
                          {isPlaylist ? "Open Playlist" : "Open YouTube"}
                        </a>
                      </div>

                      <button
                        onClick={() => toggleComplete(video.title)}
                        className={`flex items-center gap-2 text-sm
                          ${completed[video.title]
                            ? "text-green-500"
                            : "text-gray-500 dark:text-gray-300"
                          }`}
                      >
                        <FaCheckCircle />
                        {completed[video.title] ? "Completed" : "Mark Complete"}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default VideoLectures;