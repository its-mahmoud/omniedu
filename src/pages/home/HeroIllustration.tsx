import illustration from './hero_homepage.png'


export default function HeroIllustration() {
  return (
<div className="relative mx-auto w-full max-w-[660px]">
        <img
        src={illustration}  className="w-full h-auto object-contain"/>
    </div>
  )
}
