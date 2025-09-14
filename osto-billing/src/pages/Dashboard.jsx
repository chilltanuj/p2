import { useState, useEffect } from "react";

export default function Dashboard() {
  const [subscriptions, setSubscriptions] = useState([
    { module: "Cloud Security", status: "Active", usage: 70, plan: "Premium", nextBilling: "2025-10-01" },
    { module: "Endpoint Security", status: "Payment Failed", usage: 30, plan: "Standard", nextBilling: "2025-09-20" },
    { module: "Network Security", status: "Grace Period", usage: 50, plan: "Basic", nextBilling: "2025-09-25" },
    { module: "Compliance", status: "Expired", usage: 100, plan: "Premium", nextBilling: "2025-09-05" },
    { module: "VAPT", status: "Active", usage: 20, plan: "Standard", nextBilling: "2025-10-10" },
  ]);

  const billingInfo = {
    primaryEmail: "admin@osto.com",
    secondaryEmail: "billing@osto.com",
    paymentMethods: ["Visa ****1234", "MasterCard ****5678"],
    billingAddress: "123 Cyber St, Tech City, 110001",
    notifications: ["Email Alerts", "SMS Alerts"],
  };

  const [payments, setPayments] = useState([]);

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
    <div className="h-screen w-screen bg-gray-900 text-white p-6 overflow-auto">
      <h1 className="text-4xl font-bold text-[#007BFF] mb-6 text-center">Dashboard</h1>

      {/* Active Subscriptions */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-[#007BFF]">Active Subscriptions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub, idx) => (
            <div key={idx} className="p-4 border border-gray-700 rounded-lg shadow-md bg-gray-800 w-80">
              <p><strong>Module:</strong> {sub.module}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`px-2 py-1 rounded ${
                  sub.status === "Active" ? "bg-green-600 text-white" :
                  sub.status === "Payment Failed" ? "bg-red-600 text-white" :
                  sub.status === "Expired" ? "bg-gray-500 text-white" :
                  "bg-yellow-500 text-black"
                }`}>{sub.status}</span>
              </p>
              <p><strong>Usage:</strong> {sub.usage}%</p>
              <div className="w-full bg-gray-700 rounded h-2 mt-1">
                <div className="bg-[#007BFF] h-2 rounded" style={{ width: `${sub.usage}%` }}></div>
              </div>
              <p><strong>Plan:</strong> {sub.plan}</p>
              <p><strong>Next Billing:</strong> {sub.nextBilling}</p>
              <div className="flex justify-between mt-3">
                <button className="bg-[#007BFF] hover:bg-blue-600 text-white px-2 py-1 rounded">Upgrade</button>
                <button className="bg-gray-600 hover:bg-gray-500 text-white px-2 py-1 rounded">Pause</button>
                <button className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Billing Administration */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-[#007BFF]">Billing Administration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border border-gray-700 rounded-lg shadow-md bg-gray-800">
            <p><strong>Primary Email:</strong> {billingInfo.primaryEmail}</p>
            <p><strong>Secondary Email:</strong> {billingInfo.secondaryEmail}</p>
            <p><strong>Payment Methods:</strong></p>
            <ul className="list-disc list-inside">
              {billingInfo.paymentMethods.map((pm, i) => (<li key={i}>{pm}</li>))}
            </ul>
            <p><strong>Billing Address:</strong> {billingInfo.billingAddress}</p>
            <p><strong>Notifications:</strong></p>
            <ul className="list-disc list-inside">
              {billingInfo.notifications.map((n, i) => (<li key={i}>{n}</li>))}
            </ul>
          </div>
        </div>
      </section>

      {/* Invoice Menu */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-[#007BFF]">Invoices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {payments.length === 0 ? (
            <p className="text-gray-300">No invoices found.</p>
          ) : (
            payments.map((p) => (
              <div key={p.id} className="p-4 border border-gray-700 rounded-lg shadow-md bg-gray-800 w-80">
                <p><strong>Invoice:</strong> INV-{1000 + p.id}</p>
                <p><strong>Module:</strong> {p.module}</p>
                <p><strong>Amount:</strong> {p.amount}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`px-2 py-1 rounded ${
                    p.status === "Paid" ? "bg-green-600 text-white" :
                    "bg-yellow-500 text-black"
                  }`}>{p.status}</span>
                </p>
                {p.status !== "Paid" && (
                  <button
                    onClick={() => payPayment(p.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 mt-2 rounded w-full"
                  >
                    Pay Now
                  </button>
                )}
                <button
                  onClick={downloadPDF}
                  className="bg-[#007BFF] hover:bg-blue-600 text-white px-3 py-1 mt-2 rounded w-full"
                >
                  Download PDF
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
