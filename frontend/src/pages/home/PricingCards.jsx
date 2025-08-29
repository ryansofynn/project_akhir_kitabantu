const PricingCards = () => {
  return (
    <div className="bg-gray-100 text-black min-h-screen group flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-12 w-full">
        <h2 className="text-4xl text-blue-500 font-bold text-center">
          Promo Paket
        </h2>
        <p className="text-center text-sm mb-12">
          *Penuhi semua kebutuhan anda
        </p>

        <div className=" flex flex-col md:flex-row items-stretch justify-between gap-8">
          {/* Card -1 */}
          <div className="flex-1 bg-[#f9fafb] text-black rounded-2xl shadow-lg p-6 hover:bg-blue-500  hover:text-white transition-colors duration-300 flex flex-col">
            <h3 className="text-3xl font-semibold flex items-center mx-auto">
              Cuci AC
            </h3>
            <p className="text-sm mb-10 flex items-center mx-auto">
              1 set unit
            </p>
            <p className="text-4xl font-bold mb-10 flex items-center mx-auto">
              Rp 167.000
            </p>
            <ul className="space-y-3 flex-1">
              <li>✔ Cek sensor remote</li>
              <li>✔ Cek suhu inlet & outlet</li>
              <li>✔ Cleaning filter indoor</li>
              <li>✔ Cleaning Evaporator</li>
              <li>✔ Cleaning fan blower</li>
              <li>✔ Cek tekanan refrigerant</li>
              <li>✔ Cek kondensor</li>
            </ul>
            <p className="mt-7">*Garansi 14 hari</p>
            <button className="mt-6 w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl">
              Pesan Sekarang
            </button>
          </div>
          {/* Card -2 */}
          <div className="flex-1 bg-[#f9fafb] text-black rounded-2xl shadow-lg p-6 hover:bg-blue-500  hover:text-white transition-colors duration-300 flex flex-col">
            <h3 className="text-3xl font-semibold flex items-center mx-auto">
              Pasang AC
            </h3>
            <p className="text-sm mb-10 flex items-center mx-auto">
              1 set unit
            </p>
            <p className="text-4xl font-bold mb-10 flex items-center mx-auto">
              Rp 389.000
            </p>
            <ul className="space-y-3 flex-1">
              <li>✔ Instalasi unit Indoor</li>
              <li>✔ Instalasi unit Outdoor</li>
              <li>✔ Bobok pipa 1 lubang</li>
              <li>✔ Vacumizing</li>
              <li>✔ Perapihan bobokan</li>
              <li>✔ Running test</li>
            </ul>
            <p className="mt-7">*Garansi 6 bulan</p>
            <button className="mt-6 w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl">
              Pesan Sekarang
            </button>
          </div>
          {/* Card -3 */}
          <div className="flex-1 bg-[#f9fafb] text-black rounded-2xl shadow-lg p-6 hover:bg-blue-500  hover:text-white transition-colors duration-300 flex flex-col">
            <h3 className="text-3xl font-semibold flex items-center mx-auto">
              Isi Freon
            </h3>
            <p className="text-sm mb-10 flex items-center mx-auto">
              1 set unit
            </p>
            <p className="text-4xl font-bold mb-10 flex items-center mx-auto">
              Rp 336.000
            </p>
            <ul className="space-y-3 flex-1">
              <li>✔ Vacumizing</li>
              <li>✔ R22</li>
              <li>✔ R32</li>
              <li>✔ R410</li>
              <li>✔ R134</li>
            </ul>
            <p className="mt-7">*Garansi 14 hari</p>
            <button className="mt-6 w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl">
              Pesan Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCards;
