// components/StatusBadge.jsx
export default function StatusBadge({ status }) {
    const colors = {
      Active: "bg-green-600",
      "Payment Failed": "bg-red-600",
      Expired: "bg-gray-600",
      "Grace Period": "bg-yellow-600 text-black",
    };
  
    return (
      <span
        className={`inline-block px-3 py-1 text-sm rounded-full ${colors[status]}`}
      >
        {status}
      </span>
    );
  }
  