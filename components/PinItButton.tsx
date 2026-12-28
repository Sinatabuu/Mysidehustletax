"use client";

export default function PinItButton() {
  const pin = () => {
    const url = encodeURIComponent(window.location.href);
    const desc = encodeURIComponent(document.title);
    window.open("https://www.pinterest.com/pin/create/button/?url=" + url + "&description=" + desc, "_blank", "noopener");
  };
  return (
    <button
      type="button"
      onClick={pin}
      aria-label="Pin this page to Pinterest"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#e60023] px-5 py-3 font-bold text-white shadow-2xl transition-transform hover:-translate-y-1"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.4 0 0 5.4 0 12c0 5 3.2 9.3 7.7 11-.1-.9-.2-2.3 0-3.3l1.4-6s-.4-.7-.4-1.8c0-1.7 1-3 2.2-3 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.2 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.3c0 .2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.4-.6-2.8-1.4l-.7 2.8c-.3 1-1 2.3-1.5 3.1C9.6 23.8 10.8 24 12 24c6.6 0 12-5.4 12-12S18.6 0 12 0z"/>
      </svg>
      Pin it
    </button>
  );
}