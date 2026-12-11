import { GraduationCap } from 'lucide-react'

// TODO: replace the placeholder with the welcome illustration supplied by the team leader.
// Put the image in src/assets/images/, import it, and render it with <img src={...} />.
export default function WelcomeIllustration() {
  return (
    <div className="flex w-full items-center justify-center lg:w-1/2">
      <div className="relative flex size-72 items-center justify-center sm:size-96 md:size-[440px]">
        {/* Soft green glow behind the illustration */}
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-95 rounded-full bg-brand/10 blur-2xl"
        />

        <div
          role="img"
          aria-label="رسم توضيحي ترحيبي"
          className="relative flex size-full items-center justify-center rounded-full bg-navy-soft text-brand shadow-card"
        >
          <GraduationCap className="size-1/3" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
