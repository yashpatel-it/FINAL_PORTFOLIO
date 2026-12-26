import Image from "next/image";

export default function ProfileImage() {
  return (
    <div className="group relative">
      {/* Soft cyan glow behind the photo */}
      <div className="absolute -inset-3 rounded-full bg-cyan-500/10 blur-2xl transition-opacity duration-500 group-hover:bg-cyan-500/20" />

      {/* Photo frame */}
      <div className="relative h-56 w-56 overflow-hidden rounded-full border border-zinc-700 ring-1 ring-cyan-500/20 md:h-72 md:w-72 lg:h-80 lg:w-80">
        <Image
          src="/profile.jpg"
          alt="Yash Patel"
          fill
          priority
          sizes="(max-width: 768px) 224px, 320px"
          className="object-cover object-top brightness-90 saturate-75 transition-all duration-500 group-hover:brightness-100 group-hover:saturate-100"
        />

        {/* Gradient that blends the photo's bottom into the dark theme */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-zinc-950/70 to-transparent" />
      </div>
    </div>
  );
}