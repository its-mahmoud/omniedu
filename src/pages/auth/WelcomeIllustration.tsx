import welcomeImg from '../../assets/images/hi.png'

export default function WelcomeIllustration() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center lg:w-1/2">
      <div className="relative flex size-72 items-center justify-center sm:size-96 md:size-[440px]">
        <div className="pointer-events-none absolute inset-0 scale-95 rounded-full bg-[#31D582]/10 blur-2xl" />
        <img
          src={welcomeImg}
          alt="رسم توضيحي ترحيبي"
          className="relative z-10 h-full w-full select-none object-contain drop-shadow-md transition-transform duration-500 hover:scale-[1.02]"
        />
      </div>
    </div>
  )
}