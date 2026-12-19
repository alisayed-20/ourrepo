import background from "../../src/assets/Capture.png";

export default function Home() {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-106px)] max-w-7xl items-center gap-10 px-8 md:grid-cols-2">
      <div className="text-center md:text-left">
        <h1 className="mb-4 text-4xl font-bold text-[#C15F3C] md:text-5xl">
          Learn Today, Lead Tomorrow
        </h1>

        <p className="mb-6 text-[#3D3929]">
          Knowledge is the one investment that never loses its value. Start
          building the skills you need, one course at a time, and turn your
          ambition into achievement.
        </p>
      </div>

      <div className="flex justify-center md:justify-end">
        <img
          src={background}
          alt="Online learning"
          className="w-full max-w-lg rounded-2xl object-cover"
        />
      </div>
    </div>
  );
}
