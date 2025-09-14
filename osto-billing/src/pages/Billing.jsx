import Navbar from "../components/Navbar";

export default function Billing() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-start  bg-white text-black">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-start p-4 md:p-8 space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center">Billing</h1>

        <div className="overflow-x-auto w-full max-w-6xl">
          <table className="w-full border border-blue-500 rounded-xl overflow-hidden">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="px-4 py-2">Invoice #</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-center border-t border-blue-500">
                <td className="px-4 py-2">#1001</td>
                <td className="px-4 py-2">2025-09-01</td>
                <td className="px-4 py-2">$250</td>
                <td className="px-4 py-2 text-green-500">Paid</td>
                <td className="px-4 py-2">
                  <button className="px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Download</button>
                </td>
              </tr>
              <tr className="text-center border-t border-blue-500">
                <td className="px-4 py-2">#1002</td>
                <td className="px-4 py-2">2025-09-05</td>
                <td className="px-4 py-2">$450</td>
                <td className="px-4 py-2 text-yellow-500">Pending</td>
                <td className="px-4 py-2">
                  <button className="px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Pay Now</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
