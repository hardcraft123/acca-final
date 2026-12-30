import { useState } from "react";

type VideoSectionProps = {
  title: string;
  /** Video file URL. Until it is set, a grey placeholder is shown. */
  src?: string;
  /** Optional cover image shown before playing */
  poster?: string;
};

const VideoSection = ({ title, src, poster }: VideoSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-label={title} className="mt-10">
      <h3 className="text-[18px] font-normal text-black mb-4">{title}</h3>

      <div className="relative w-full aspect-video bg-[#D9D9D9] overflow-clip">
        {isPlaying && src ? (
          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            disabled={!src}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 flex items-center justify-center disabled:cursor-default"
          >
            {poster && (
              <img
                src={poster}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="relative w-12 h-12 sm:w-16 sm:h-16 fill-white drop-shadow transition-transform duration-200 group-enabled:group-hover:scale-110"
            >
              <path d="M7 4.5v15a.75.75 0 0 0 1.14.64l12-7.5a.75.75 0 0 0 0-1.28l-12-7.5A.75.75 0 0 0 7 4.5Z" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
};

export default VideoSection;
