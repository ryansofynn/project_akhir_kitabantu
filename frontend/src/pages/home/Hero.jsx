import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('../src/assets/background.jpg')",
      }}
    >
      {/* Overlay gelap */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
        {/* Judul */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Jasa Service <span className="text-blue-500">AC</span> Panggilan
          <br />
          100% <span className="text-blue-500">Bergaransi</span>
        </motion.h1>

        {/* Paragraf */}
        <motion.p
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Jika Anda{" "}
          <span className="text-blue-500 font-bold">Mencari Jasa</span> Cuci AC,
          Jasa Perbaikan AC & Bongkar Pasang AC? Anda Di Tempat yang Tepat,
          <span className="text-blue-500 font-bold"> Layanan Terbaik</span>{" "}
          Dengan Teknisi Internal,{" "}
          <span className="text-blue-500 font-bold">Ahli </span> &{" "}
          <span className="text-blue-500 font-bold">Pengalaman</span>.
        </motion.p>

        {/* Tombol (masuk berbarengan) */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-3xl transition">
            Selengkapnya
          </button>
          <button className="bg-white hover:bg-gray-300 text-blue-500 font-semibold px-6 py-3 rounded-3xl transition">
            Kontak Kami
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
