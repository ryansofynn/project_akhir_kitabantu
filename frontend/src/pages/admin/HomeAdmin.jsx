export default function HomeAdmin() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">
        Selamat Datang, Ryan Sofyan 👋
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-3xl font-bold mt-2">28</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Penjualan</h2>
          <p className="text-3xl font-bold mt-2">$12,500</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Performance</h2>
          <p className="text-3xl font-bold mt-2">85%</p>
        </div>
      </div>
    </>
  );
}
