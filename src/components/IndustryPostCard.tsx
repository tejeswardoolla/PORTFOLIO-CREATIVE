import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { VerifiedXPost } from '../config/perspectives';

interface IndustryPostCardProps {
  post: VerifiedXPost;
}

export function IndustryPostCard({ post }: IndustryPostCardProps) {
  const [avatarSrc, setAvatarSrc] = useState(post.avatarUrl);

  return (
    <a
      href={post.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read original X post by ${post.authorName} (${post.handle})`}
      className="industry-card group flex h-full flex-col justify-between bg-[#141210]/85 p-7 backdrop-blur-xl transition-colors duration-400 hover:bg-[#1E1B18]/90 md:p-8"
    >
      <div>
        {/* Card Header: Real Circular Avatar, Name, Role, Number */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={avatarSrc}
              alt={`${post.authorName} profile avatar`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => {
                if (avatarSrc !== post.fallbackAvatarUrl) {
                  setAvatarSrc(post.fallbackAvatarUrl);
                }
              }}
              className="h-11 w-11 shrink-0 rounded-full border border-white/15 object-cover bg-[#181614]"
            />
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-medium leading-tight text-[#F5F0E8]">
                {post.authorName}
              </h3>
              <p className="mt-0.5 truncate text-xs text-[#A7A19A]">{post.authorRole}</p>
            </div>
          </div>

          <span className="font-sans-ui text-[11px] font-medium tracking-[0.14em] text-[#A7A19A]/55">
            {post.number}
          </span>
        </div>

        {/* Original Verified Post Text */}
        <blockquote className="mt-6 whitespace-pre-line text-[13.5px] leading-[1.68] text-[#F5F0E8]/90">
          {post.quote}
        </blockquote>
      </div>

      {/* Bottom Hairline Divider & Handle / Original X Link */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-[#9E9B95]">
          <span>{post.topic}</span>
          <span className="text-[#9E9B95]/75">{post.publishedDate}</span>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.1] pt-3.5">
          <span className="text-xs font-medium text-[#9E9B95]/85 transition-colors group-hover:text-white">
            {post.handle}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#9E9B95]/85 transition-colors group-hover:text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
