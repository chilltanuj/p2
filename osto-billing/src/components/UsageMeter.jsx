// components/UsageMeter.jsx
export default function UsageMeter({ usage }) {
    return (
      <div className="w-full bg-gray-700 rounded-full h-2 mt-3">
        <div
          className="bg-purple-600 h-2 rounded-full"
          style={{ width: `${usage}%` }}
        ></div>
      </div>
    );
  }
  