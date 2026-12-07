import React, { useState } from "react";

export interface OrganizerSocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
}

export interface OrganizerCardProps {
  name: string;
  role: string;
  image: string;
  alt?: string;
  socials?: OrganizerSocialLinks;
  className?: string;
}

/**
 * Standalone Organizer Card supporting dark & light modes, portrait frame
 * with graceful monogram fallback on image load failure, name, role, and social links.
 */
export const OrganizerCard: React.FC<OrganizerCardProps> = ({
  name,
  role,
  image,
  alt,
  socials,
  className = "",
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article
      className={`flex min-h-[489px] w-full max-w-[310px] flex-col rounded-[22px] border border-gray-200 bg-white px-4 pt-4 pb-[18px] shadow-[0_2px_10px_rgba(17,24,39,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_10px_24px_rgba(17,24,39,0.07)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] dark:hover:border-zinc-700 dark:hover:shadow-[0_14px_34px_rgba(0,0,0,0.6)] ${className}`}
    >
      {/* Portrait Container */}
      <div className="mb-3.5 h-[280px] sm:h-[353px] w-full overflow-hidden rounded-[14px] bg-gray-100 dark:bg-zinc-800">
        {!imgFailed && image ? (
          <img
            src={image}
            alt={alt ?? name}
            draggable={false}
            onError={() => setImgFailed(true)}
            className="block h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#19090d] via-zinc-900 to-zinc-950 text-white">
            <span className="font-mono text-3xl font-bold tracking-tight text-[#FF476A]">
              {initials || "HWI"}
            </span>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              HWI × AIKTC
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 min-h-[96px] min-w-0 flex-col translate-y-[4px]">
        <h2 className="mb-[5px] truncate text-xl font-bold leading-[1.18] tracking-[-0.025em] text-gray-900 dark:text-zinc-50">
          {name}
        </h2>
        <p className="mb-1.5 truncate text-[11.5px] font-medium tracking-[0.02em] text-gray-500 dark:text-zinc-400">
          {role}
        </p>

        {/* Social Links */}
        {socials && (
          <div className="mt-auto flex items-center gap-[9px] pt-2">
            {socials.github && (
              <a
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-[#DC143C] hover:bg-gray-100 hover:text-gray-900 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:border-[#FF476A] dark:hover:bg-zinc-700 dark:hover:text-white"
                href={socials.github}
                target={socials.github.startsWith("http") ? "_blank" : undefined}
                rel={socials.github.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={`${name} GitHub`}
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="block h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
            )}
            {socials.linkedin && (
              <a
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-[#DC143C] hover:bg-gray-100 hover:text-gray-900 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:border-[#FF476A] dark:hover:bg-zinc-700 dark:hover:text-white"
                href={socials.linkedin}
                target={socials.linkedin.startsWith("http") ? "_blank" : undefined}
                rel={socials.linkedin.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={`${name} LinkedIn`}
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="block h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            )}
            {socials.email && (
              <a
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-[#DC143C] hover:bg-gray-100 hover:text-gray-900 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:border-[#FF476A] dark:hover:bg-zinc-700 dark:hover:text-white"
                href={socials.email.startsWith("mailto:") ? socials.email : `mailto:${socials.email}`}
                aria-label={`Email ${name}`}
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  className="block h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
