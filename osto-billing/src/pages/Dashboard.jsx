import { useEffect, useState } from "react";

export default function Dashboard() {
  const [subscriptions, setSubscriptions] = useState([
    // Sample content for testing before backend
    {
      id: 1,
      module: "Cloud Security",
      status: "Active",
      plan: "Premium",
      next_billing: "2025-10-01",
    },
    {
      id: 2,
      module: "Endpoint Security",
      status: "Payment Failed",
      plan: "Standard",
      next_billing: "2025-09-20",
    },
    {
      id: 3,
      module: "Network Security",
      status: "Grace Period",
      plan: "Basic",
      next_billing: "2025-09-25",
    },
    {
      id: 4,
      module: "Compliance",
      status: "Expired",
      plan: "Premium",
      next_billing: "2025-09-05",
    },
    {
      id: 5,
      module: "VAPT",
      status: "Active",
      plan: "Standard",
      next_billing: "2025-10-10",
    },
  ]);

  // Uncomment to fetch real data from backend
  /*
  useEffect(() => {
    fetch("http://localhost:8080/api/subscriptions")
      .then(res => res.json())
      .then(data => setSubscriptions(data))
      .catch(err => console.error(err));
  }, []);
  */

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white text-black p-6">
      <h1 className="text-4xl font-bold text-[#5900ff] mb-6">Subscriptions</h1>

      {subscriptions.length === 0 ? (
        <p>No subscriptions found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub) => (
            <div
              key={sub.id}
              className="p-4 border border-gray-300 rounded-lg shadow-md w-80 bg-gray-50"
            >
              <p><strong>Module:</strong> {sub.module}</p>
              <p><strong>Status:</strong> {sub.status}</p>
              <p><strong>Plan:</strong> {sub.plan}</p>
              <p><strong>Next Billing:</strong> {sub.next_billing}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
