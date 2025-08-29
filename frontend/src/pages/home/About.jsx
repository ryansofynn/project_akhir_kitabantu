import { FaRegCheckCircle } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import { HiWrenchScrewdriver } from "react-icons/hi2";
import { FaAward } from "react-icons/fa6";

const About = () => {
  const points = [
    "Kemudahan",
    "Kecepatan",
    "Kepastian baik dari segi waktu ataupun biaya",
  ];

  const services = [
    {
      icon: <FaAward className="w-12 h-12 text-blue-500" />,
      title: "Dealer AC Resmi",
      desc: "Kami adalah Dealer dan Distributor Resmi bersertifikat dari Brand ternama.",
    },
    {
      icon: <HiWrenchScrewdriver className="w-12 h-12 text-blue-600" />,
      title: "Pelayanan Purna Jual",
      desc: "Tidak hanya menjual produk, kami juga memiliki pelayanan purna jual yang sesuai kebutuhan Anda.",
    },
    {
      icon: <IoShieldCheckmark className="w-12 h-12 text-blue-500" />,
      title: "E-report",
      desc: "Laporan PDF hasil pengerjaan yang akan membantu Anda memahami kondisi AC sebelum dan setelah service.",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center py-16 px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Grid utama logo + teks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <img
              src="/favicons-1.png"
              alt="Logo Ke-Rumah.com"
              className="max-w-[220px] sm:max-w-xs md:max-w-sm lg:max-w-md drop-shadow-lg animate-fadeIn"
            />
          </div>

          {/* Teks */}
          <div className="animate-fadeIn delay-200">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-500 mb-6">
              Tentang Kami
            </h2>
            <p className="text-gray-900 leading-relaxed mb-4 text-lg">
              <span className="font-bold">Kitabantu</span> adalah perusahaan
              yang berdedikasi dalam bidang{" "}
              <span className="font-bold">Sales & Service AC ruangan</span>.
            </p>
            <p className="text-gray-900 leading-relaxed mb-6 text-lg">
              Selain menyediakan kebutuhan AC Ruangan, kami juga memberikan
              layanan purna jual yang berkomitmen pada:
            </p>

            <ul className="space-y-3">
              {points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center text-gray-900 text-lg"
                >
                  <FaRegCheckCircle className="text-blue-500 mr-3 w-6 h-6" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CardList di bawah */}
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {services.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-3 text-blue-500">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
