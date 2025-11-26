import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="ElevestIQ home">
      Elevest<span>IQ</span>
      <span className="logo__mark" />
      <span className="logo__text">ElevestIQ</span>
    </Link>
  );
}
