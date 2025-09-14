import { useEffect, useState } from "react";

export default function Payments() {
  const [payments, setPayments] = useState([
    {
      id: 1,
      invoiceNo: "INV-1001",
      user: "John Doe",
      amount: 49.99,
      status: "Completed",
      date: "2025-09-14",
    },
    {
      id: 2,
      invoiceNo: "INV-1002",
      user: "Jane Smith",
      amount: 79.99,
      status: "Pending",
      date: "2025-09-12",
    },
    {
      id: 3,
      invoiceNo: "INV-1003",
      user: "Alice Johnson",
      amount: 19.99,
      status: "Failed",
      date: "2025-09-10",
    },
  ]);

  // Uncomment to fetch from backend
  /*
  useEffect(() => {
    fetch("http://localhost:8080/api/payments")
      .then(res => res.json())
      .then(data => setPayments(data))
      .catch(err => console.error(err));
  }, []);
  */

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-start bg-white text-black p-6 overflow-auto">
      <h1 className="text-4xl font-bold text-[#006eff] mb-6">Payments</h1>

      {payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {payments.map((pay) => (
            <div
              key={pay.id}
              className="p-4 border border-gray-300 rounded-lg shadow-md w-80 bg-gray-50 flex flex-col justify-between"
            >
              <div className="mb-4">
                <p><strong>Invoice:</strong> {pay.invoiceNo}</p>
                <p><strong>User:</strong> {pay.user}</p>
                <p><strong>Amount:</strong> ${pay.amount}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`px-2 py-1 rounded ${
                      pay.status === "Completed"
                        ? "bg-green-200 text-green-800"
                        : pay.status === "Pending"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {pay.status}
                  </span>
                </p>
                <p><strong>Date:</strong> {pay.date}</p>
              </div>

              <button className="bg-[#00f7ff] hover:bg-blue-500 text-white px-4 py-2 rounded w-full">
                Download Invoice
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
