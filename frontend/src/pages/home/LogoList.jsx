const LogoList = () => {
  const logoList = [
    "../src/assets/daikin.jpg",
    "../src/assets/gree.jpg",
    "../src/assets/lg.jpg",
    "../src/assets/midea.jpg",
    "../src/assets/panasonic.jpg",
    "../src/assets/sharp.jpg",
  ];

  return (
    <section className=" py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
          {logoList.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center grayscale hover:grayscale-0 transition"
            >
              <img
                src={logo}
                alt={`Logo ${index + 1}`}
                className="h-12 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoList;
