export default function StartIcon({isFavorite}:{isFavorite:boolean}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_512_428)">
        <path
          d="M8.00002 12.1733L3.29802 14.8053L4.34802 9.52L0.391357 5.86133L5.74269 5.22667L8.00002 0.333332L10.2574 5.22667L15.6087 5.86133L11.652 9.52L12.702 14.8053L8.00002 12.1733Z"
          fill={isFavorite?"#f2c94c":"#E0E0E0"}
        />
      </g>
      <defs>
        <clipPath id="clip0_512_428">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
