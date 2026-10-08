export default function Footer() {
  return (
    <footer className="diary-footer">
      <p>Made with a sip of diet coke, late nights, and questionable life decisions · {new Date().getFullYear()}</p>
      <p className="diary-footer-small">Inspired by a book close to my heart: Diary of a Wimpy Kid</p>
    </footer>
  );
}
