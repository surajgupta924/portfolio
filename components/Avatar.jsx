import { useState } from 'react';

export default function Avatar({ src, name = 'Suraj Gupta', alt = name, priority }) {
  const [failedSource, setFailedSource] = useState('');
  const imageSrc = !src || src === '/images/profile.png' ? '/images/profile.jpg' : src;
  const frame =
    'relative h-48 w-48 rounded-full border-4 border-white ring-2 ring-[#334155]/30 shadow-xl sm:h-56 sm:w-56 lg:h-72 lg:w-72';

  if (failedSource === imageSrc) {
    const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('');
    return (
      <span
        aria-hidden="true"
        className={`${frame} grid place-items-center bg-[#eef2ff] font-display text-5xl font-bold text-[#4f46e5]`}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      width={288}
      height={288}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailedSource(imageSrc)}
      className={`${frame} object-cover object-top`}
    />
  );
}
