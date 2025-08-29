export default function DataKaryawan() {
  const employees = [
    {
      id: 1,
      name: "Ryan Sofyan",
      nip: "1280001",
      position: "Fullstack Development",
      email: "ryan@example.com",
    },
    {
      id: 2,
      name: "Budi Santoso",
      nip: "1280002",
      position: "Teknisi",
      email: "budi@example.com",
    },
    {
      id: 3,
      name: "Citra Lestari",
      nip: "1280003",
      position: "Admin",
      email: "citra@example.com",
    },
    {
      id: 4,
      name: "Dewi Putri",
      nip: "1280004",
      position: "Costumer Service",
      email: "dewi@example.com",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">📊 Data Karyawan</h2>

      <div className="bg-white rounded-2xl shadow-md p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className=" py-2 border">ID</th>
                <th className=" py-2 border">Nama</th>
                <th className=" py-2 border">Nip</th>
                <th className=" py-2 border">Posisi</th>
                <th className=" py-2 border">Email</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 border">{emp.id}</td>
                  <td className="px-4 py-2 border">{emp.name}</td>
                  <td className="px-4 py-2 border">{emp.nip}</td>
                  <td className="px-4 py-2 border">{emp.position}</td>
                  <td className="px-4 py-2 border">{emp.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
