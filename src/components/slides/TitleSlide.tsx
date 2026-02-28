// TitleSlide.tsx
const TitleSlide = () => {
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center text-white rounded-lg overflow-hidden"
      style={{
        backgroundImage: `url('/src/assets/coastal-hero.png')`, // move image to assets folder
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/45 rounded-lg" />

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          INCOIS Coastal Monitoring
        </h1>
        <p className="text-xl text-white/85 drop-shadow">
          Real-time hazard detection & early warning system
        </p>
      </div>
    </div>
  );
};

export default TitleSlide;