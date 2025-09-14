import React, { useEffect, useState } from "react";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [newPayment, setNewPayment] = useState({
    module: "",
    amount: "",
    status: "Pending",
    date: "",
  });

  // Fetch payments from backend
  const fetchPayments = () => {
    fetch("http://localhost:8080/api/payments")
      .then((res) => res.json())
      .then((data) => setPayments(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const addPayment = () => {
    if (!newPayment.module || !newPayment.amount) return alert("Fill all fields");

    fetch("http://localhost:8080/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPayment),
    })
      .then((res) => res.json())
      .then((data) => {
        setPayments((prev) => [...prev, data]);
        setNewPayment({ module: "", amount: "", status: "Pending", date: new Date().toISOString().split("T")[0] });
      })
      .catch(console.error);
  };

  const payPayment = (id) => {
    fetch(`http://localhost:8080/api/payments/pay/${id}`, { method: "PUT" })
      .then((res) => res.json())
      .then(() => fetchPayments())
      .catch(console.error);
  };

  const downloadPDF = () => {
    fetch("http://localhost:8080/api/payments/download")
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "payments.json");
        document.body.appendChild(link);
        link.click();
        link.remove();
      });
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-start bg-gray-900 text-white px-6 pt-24 overflow-auto">
      <h1 className="text-3xl font-bold text-[#007BFF] mb-6">Payments</h1>

      {/* Add Payment Form */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Module"
          value={newPayment.module}
          onChange={(e) => setNewPayment({ ...newPayment, module: e.target.value })}
          className="w-full p-2 mb-2 rounded bg-gray-700 text-white"
        />
        <input
          type="number"
          placeholder="Amount"
          value={newPayment.amount}
          onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
          className="w-full p-2 mb-2 rounded bg-gray-700 text-white"
        />
        <button
          onClick={addPayment}
          className="w-full bg-[#007BFF] hover:bg-blue-600 text-white py-2 rounded"
        >
          Add Payment
        </button>
      </div>

      {/* Payments List */}
      <div className="w-full max-w-4xl bg-gray-800 p-6 rounded-lg shadow-md">
        {payments.length === 0 ? (
          <p className="text-gray-300">No payments found.</p>
        ) : (
          payments.map((p) => (
            <div key={p.id} className="flex justify-between items-center p-4 border-b border-gray-700">
              <div>
                <p className="font-semibold">{p.module}</p>
                <p className="text-gray-300 text-sm">{p.date}</p>
              </div>
              <div className="flex gap-4 items-center">
                <p
                  className={`font-semibold ${
                    p.status === "Paid"
                      ? "text-green-400"
                      : p.status === "Pending"
                      ? "text-yellow-400"
                      : "text-red-500"
                  }`}
                >
                  {p.status}
                </p>
                <p className="font-semibold">{p.amount}</p>
                {p.status !== "Paid" && (
                  <button
                    onClick={() => payPayment(p.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Pay Now
                  </button>
                )}
                <button
                  onClick={downloadPDF}
                  className="bg-[#007BFF] hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Download PDF
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
