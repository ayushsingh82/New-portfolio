import { Friend } from "../Dystil";

// A mascot with a curved arrow pointing at the Instagram channel.
export default function Follow() {
  return (
    <div className="follow-row">
      <Friend name="fox" color="#f07656" happy />
      <svg className="curve" viewBox="0 0 90 60" aria-hidden="true">
        <path d="M6 14C24 56 54 58 80 34" />
        <path d="M66 34l15-1-4 15" />
      </svg>
      <a href="https://www.instagram.com/letayushtravel/" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="insta" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#feda75" />
              <stop offset=".3" stopColor="#fa7e1e" />
              <stop offset=".55" stopColor="#d62976" />
              <stop offset=".8" stopColor="#962fbf" />
              <stop offset="1" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6.5" fill="url(#insta)" />
          <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="16.3" cy="7.7" r="1.1" fill="#fff" />
        </svg>
        Follow my aviation channel
      </a>
    </div>
  );
}
