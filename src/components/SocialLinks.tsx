export default function SocialLinks() {
  return (
    <section className="flex flex-col items-center gap-2 py-6">
      <span className="text-stone-600 text-lg mb-2">Follow us for updates</span>
      <div className="flex gap-6">
        <a href="https://www.facebook.com/profile.php?id=61583904333192" aria-label="Facebook" className="text-stone-600 hover:text-[#6d50a8] transition" target="_blank" rel="noreferrer noopener">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
          </svg>
        </a>
        <a href="https://www.instagram.com/unclebrewcoffee/?hl=en" aria-label="Instagram" className="text-stone-600 hover:text-[#6d50a8] transition" target="_blank" rel="noreferrer noopener">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1.5 1.5 0 11.001 3.001A1.5 1.5 0 0116.5 6z" />
          </svg>
        </a>
        <a href="#" aria-label="Twitter" className="text-stone-600 hover:text-[#6d50a8] transition hidden">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M22.162 5.656c-.64.283-1.328.476-2.048.562.737-.444 1.302-1.146 1.57-1.983-.689.408-1.45.704-2.262.865A3.428 3.428 0 0015.5 4c-1.897 0-3.437 1.54-3.437 3.436 0 .27.03.533.09.786C8.08 8.064 5.064 6.2 3.03 3.61c-.296.506-.464 1.094-.464 1.72 0 1.188.605 2.236 1.523 2.852-.56-.02-1.087-.172-1.547-.428v.043c0 1.66 1.182 3.04 2.75 3.354-.287.078-.59.12-.9.12-.22 0-.437-.02-.646-.06.438 1.37 1.71 2.37 3.215 2.396a6.875 6.875 0 01-4.256 1.468c-.276 0-.547-.016-.815-.048A9.706 9.706 0 009.5 20c6.038 0 9.344-5.002 9.344-9.345v-.425c.64-.46 1.19-1.036 1.634-1.691-.592.264-1.226.444-1.897.526z" />
          </svg>
        </a>
      </div>
    </section>
  );
}
