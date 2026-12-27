import Link from "next/link";

type Soundtrack = {
  _id: string;
  title: string;
  movie: string;
  composer: string;
  moods?: string[];
};

type Props = {
  soundtrack: Soundtrack;
  href?: string; // optional navigation
};

export default function SoundtrackCard({ soundtrack, href }: Props) {
  const CardContent = (
    <div
      className="
    rounded-xl
    border border-zinc-700
    bg-zinc-900
    p-5
    shadow-sm
    transition-all
    duration-200
    ease-in-out
    hover:-translate-y-1
    hover:bg-zinc-800
    hover:shadow-md
  "
    >
      {/* Title */}
      <h3 className="text-lg text-white font-semibold mb-1 break-words">
        {soundtrack.title}
      </h3>

      {/* Meta */}
      <p className="text-sm text-gray-400 mb-3 break-words">
        {[soundtrack.movie, soundtrack.composer]
          .filter((value) => value?.trim())
          .join(" · ")}
      </p>

      {/* Mood tags */}
      {Array.isArray(soundtrack.moods) && soundtrack.moods.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {soundtrack.moods.map((mood) => (
            <span
              key={mood}
              className="text-xs px-2 py-1 rounded-full border border-zinc-700 text-gray-300"
            >
              {mood}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  // If clickable, wrap with Link
  if (href) {
    return (
      <Link href={href} className="block">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}
