import type { IngredientId } from "../data";

interface Props {
  name: IngredientId;
  className?: string;
}

export default function IngredientIcon({ name, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      {name === "strawberry" && (
        <g>
          <path
            d="M20 34c-6.6 0-11-5.8-11-11.4 0-4.7 4.3-6.8 11-6.8s11 2.1 11 6.8C31 28.2 26.6 34 20 34Z"
            fill="#d94251"
          />
          <path
            d="M20 34c-3.7 0-6.6-2.6-8-6.1 2.2 1.7 4.9 2.6 8 2.6s5.8-.9 8-2.6C26.6 31.4 23.7 34 20 34Z"
            fill="#b52f3d"
            opacity=".55"
          />
          <path
            d="M20 16.5c-2-4.2-7.3-5.5-7.3-5.5 1.3 3.4 3.5 5 5.4 5.5-1.9.1-4.6-.3-6.4-1.8.8 3.1 3.5 4.2 5.6 4.2-.9.6-2.8 1-4.2.6 1.7 2.2 4.5 2.3 6.9 2.3s5.2-.1 6.9-2.3c-1.4.4-3.3 0-4.2-.6 2.1 0 4.8-1.1 5.6-4.2-1.8 1.5-4.5 1.9-6.4 1.8 1.9-.5 4.1-2.1 5.4-5.5 0 0-5.3 1.3-7.3 5.5Z"
            fill="#7b995b"
          />
          <g fill="#f5e3b7">
            <ellipse cx="15.5" cy="23" rx=".9" ry="1.3" transform="rotate(-18 15.5 23)" />
            <ellipse cx="21" cy="21.5" rx=".9" ry="1.3" transform="rotate(10 21 21.5)" />
            <ellipse cx="25" cy="25" rx=".9" ry="1.3" transform="rotate(24 25 25)" />
            <ellipse cx="18.5" cy="28" rx=".9" ry="1.3" transform="rotate(-8 18.5 28)" />
            <ellipse cx="23" cy="30" rx=".9" ry="1.3" transform="rotate(14 23 30)" />
          </g>
          <path
            d="M14 21c1.4-2.3 3.4-3.5 6-3.9"
            stroke="#ff8b93"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity=".6"
            fill="none"
          />
        </g>
      )}

      {name === "pistachio" && (
        <g>
          <ellipse cx="14" cy="21" rx="8" ry="10.5" fill="#d9c9a5" transform="rotate(-22 14 21)" />
          <path
            d="M8 17c1.3-3.6 5-5.8 8.6-5.4 2.4 2.9 2.2 8.3-.7 11.6-3.8.5-7.8-2-7.9-6.2Z"
            fill="#b3a17a"
            transform="rotate(-22 14 21)"
          />
          <ellipse cx="26" cy="21" rx="8" ry="10.5" fill="#cdbb94" transform="rotate(22 26 21)" />
          <path
            d="M20 20c1.6-5.6 6.7-8.2 11-6.7 1.9 4.5-.4 11.4-5.2 13.4-3.9-1.1-6.2-3.7-5.8-6.7Z"
            fill="#93a95a"
          />
          <path
            d="M23 14.4c2.6-1.6 5.5-1.3 7.3-.1"
            stroke="#b8cc80"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity=".85"
          />
        </g>
      )}

      {name === "cocoa" && (
        <g>
          <path
            d="M27.7 6.7c4.3 1.2 6.7 8.2 3.7 15.4-2.8 6.8-9.5 11.6-15.7 10.3-4.1-3.6-4.6-12.2-.1-18.9C19.2 8 23.8 5.6 27.7 6.7Z"
            fill="#7a4a30"
          />
          <path
            d="M26.4 9.4c3 1.3 4.2 6.9 1.9 12.3-2.1 5-7.1 8.8-11.6 8.4 2.9 3 9.3.4 12.6-5.1 3.4-5.7 2.2-13.5-2.9-15.6Z"
            fill="#5f3724"
            opacity=".8"
          />
          <g stroke="#b77b54" strokeWidth="1.3" strokeLinecap="round" opacity=".7">
            <path d="M27 10c-2.5 3.7-4.6 9.3-5.5 15.2" />
            <path d="M22.7 22.5c-2.8 1.1-5.3 1.4-7.6 1" />
          </g>
          <path d="M25 8c1.6-.9 3.2-1.4 4.6-1.5" stroke="#8e6a48" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {name === "rose" && (
        <g>
          <path
            d="M20 8.6c4.4-1.1 8.3 2 8.2 6.4-.1 4.3-3 8.4-7.1 9.9-1.2.5-2.3.7-3.4.7-1.1 0-2.2-.2-3.4-.7-4.1-1.5-7-5.6-7.1-9.9-.1-4.4 3.8-7.5 8.2-6.4.9.2 2.2.9 2.3 1.6.1-.7 1.4-1.4 2.3-1.6Z"
            fill="#a66472"
          />
          <path
            d="M20 12.2c2.7-1 5.6.7 5.7 3.5.1 2.6-1.7 5.5-4.2 6.8-1 .5-2 .6-3 .1-2.6-1.2-4.1-4.2-3.8-6.8.3-2.8 3.1-4.5 5.3-3.6Z"
            fill="#c07d87"
          />
          <path
            d="M20 15.6c1.4-.4 2.9.4 3.1 1.9.2 1.4-.8 3.1-2.1 3.8-.6.3-1.3.3-1.9 0-1.4-.7-2.2-2.4-1.9-3.8.2-1.4 1.6-2.3 2.8-1.9Z"
            fill="#8a4c5b"
          />
          <path
            d="M13 25.7c-1.5 2.9-1.7 4.9-.5 6.1 1.4 1.4 3.6.6 4.7-1.1-2 .1-3.1-1.5-4.2-5Z"
            fill="#7d995d"
          />
          <path
            d="M9.7 27c.6 1.6 1.7 2.8 3.3 3.3 1.6.5 3.4-.2 4.7-1.7"
            fill="none"
            stroke="#7d995d"
            strokeWidth="1.2"
            opacity=".6"
            strokeLinecap="round"
          />
        </g>
      )}

      {name === "cream" && (
        <g>
          <path
            d="M20 33c6.9 0 12-4 12-8.6 0-2.4-1.4-4.2-3.6-5.2.7-.7 1.1-1.7 1.1-2.8 0-2.7-2.2-4.9-5-4.9-.8 0-1.6.2-2.3.6C21.4 9.5 19 7.6 16.2 7.6c-2.9 0-5.3 2.1-5.8 4.8-2.6.1-4.6 2.1-4.6 4.7 0 1.3.5 2.4 1.3 3.2C6.6 21 7 22.1 7 23.2 7 28 11.7 33 20 33Z"
            fill="#eee0c8"
          />
          <path
            d="M20 33c-5.2 0-9.2-2.4-10.8-5.7 2.4 1.7 5.8 2.7 9.8 2.7 4.4 0 8.2-1.2 10.6-3.1C27.8 30.5 24 33 20 33Z"
            fill="#d4c0a2"
          />
          <path
            d="M14 17c2.2-1.7 6-2.4 9.2-1.3M15.5 22c3.1-1.6 7.2-1.9 10.3-.6M13.5 12.5c1.3-1.2 3.2-1.8 5.1-1.5"
            stroke="#fbf1e0"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}

      {name === "vanilla" && (
        <g>
          <path
            d="M11 31.5c-2.6-1.1-2.5-4.9.3-7.6 2.9-2.8 9.5-5.7 13.6-4.4 1.6 1.6 1.4 4.7-.5 7.2-2.8 3.7-9.4 6.5-13.4 4.8Z"
            fill="#6c4a33"
          />
          <path
            d="M13.5 30.2c-1.7-.8-1.3-3.1.7-5.1 2.3-2.3 7-4.5 10.1-3.6.6 1.2 0 3-1.5 4.7-2.2 2.5-6.5 4.5-9.3 4Z"
            fill="#97704d"
            opacity=".7"
          />
          <g fill="#f0e2c3">
            <ellipse cx="27" cy="12" rx="3.1" ry="6.8" transform="rotate(38 27 12)" />
            <ellipse cx="33" cy="16" rx="3.1" ry="6.8" transform="rotate(78 33 16)" />
            <ellipse cx="31" cy="23" rx="3.1" ry="6.8" transform="rotate(118 31 23)" />
            <ellipse cx="24" cy="23.5" rx="3.1" ry="6.8" transform="rotate(158 24 23.5)" />
            <ellipse cx="20" cy="17" rx="3.1" ry="6.8" transform="rotate(198 20 17)" />
          </g>
          <circle cx="26.5" cy="18" r="3.3" fill="#caa86f" />
          <circle cx="26.5" cy="18" r="1.3" fill="#f5e7c8" />
        </g>
      )}

      {name === "gold" && (
        <g>
          <path d="M15 8 23 13 19 21 11 16Z" fill="#d9b478" />
          <path d="M15 8 18 16 19 21 11 16Z" fill="#f3d9a8" opacity=".75" />
          <path d="M27 20 33 23 30 30 24 27Z" fill="#c79e60" />
          <path d="M12 25 17 28 14 34 9 31Z" fill="#d9b478" opacity=".8" />
          <path
            d="M30 8.5c.4 2 1.3 2.9 3.3 3.3-2 .4-2.9 1.3-3.3 3.3-.4-2-1.3-2.9-3.3-3.3 2-.4 2.9-1.3 3.3-3.3Z"
            fill="#f3d9a8"
          />
        </g>
      )}

      {name === "sugar" && (
        <g fill="#f3e9da">
          <circle cx="14" cy="15" r="2.3" opacity=".95" />
          <circle cx="26" cy="12" r="1.5" opacity=".7" />
          <circle cx="28" cy="24" r="2" opacity=".9" />
          <circle cx="17" cy="27" r="1.4" opacity=".65" />
          <circle cx="22" cy="19" r="1" opacity=".6" />
          <path
            d="M9 21c.3 1.4.9 2 2.3 2.3-1.4.3-2 .9-2.3 2.3-.3-1.4-.9-2-2.3-2.3 1.4-.3 2-.9 2.3-2.3Z"
            opacity=".9"
          />
          <path
            d="M31 32c.3 1.1.7 1.5 1.8 1.8-1.1.3-1.5.7-1.8 1.8-.3-1.1-.7-1.5-1.8-1.8 1.1-.3 1.5-.7 1.8-1.8Z"
            opacity=".7"
          />
        </g>
      )}
    </svg>
  );
}
