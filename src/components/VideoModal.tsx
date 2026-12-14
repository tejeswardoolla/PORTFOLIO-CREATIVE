import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface ActiveModalMedia {
  title: string;
  category: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  brief?: string;
}

interface VideoModalProps {
  media: ActiveModalMedia | null;
  onClose: () => void;
  onLockScroll: (locked: boolean) => void;
}

export function VideoModal({ media, onClose, onLockScroll }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!media) return;

    onLockScroll(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      onLockScroll(false);
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [media, onClose, onLockScroll]);

  const handleClose = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    onClose();
  };

  const isPortrait = media ? media.height > media.width : false;

  return (
    <AnimatePresence>
      {media && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${media.title} video player`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0D0C0B] shadow-2xl ${
              isPortrait ? 'max-w-[440px]' : 'max-w-5xl'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#9E9B95]">
                  {media.category}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-medium text-white sm:text-2xl">
                  {media.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close video modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-white/45 hover:bg-white/[0.14] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Container respecting true aspect ratio */}
            <div className="relative flex items-center justify-center bg-black">
              <video
                ref={videoRef}
                key={media.videoSrc}
                src={media.videoSrc}
                poster={media.posterSrc}
                controls
                autoPlay
                playsInline
                className={`w-full bg-black object-contain ${
                  isPortrait ? 'max-h-[75vh]' : 'max-h-[76vh]'
                }`}
                style={{
                  aspectRatio: `${media.width} / ${media.height}`,
                }}
              />
            </div>

            {media.brief && (
              <div className="border-t border-white/[0.08] px-5 py-3.5 sm:px-6">
                <p className="text-xs leading-relaxed text-[#A7A19A] sm:text-sm">
                  {media.brief}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
