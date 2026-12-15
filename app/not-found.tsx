import Link from "next/link";
export default function Missing() {
  return (
    <main className="wrap block">
      <h1>Page not found</h1>
      <p lang="kn">ಪುಟ ಲಭ್ಯವಿಲ್ಲ</p>
      <Link className="primary mt-6" href="/">
        Return home · ಮುಖಪುಟ
      </Link>
    </main>
  );
}
