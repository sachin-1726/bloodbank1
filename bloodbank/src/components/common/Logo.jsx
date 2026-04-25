export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2C12 2 5 9.5 5 14a7 7 0 0 0 14 0C19 9.5 12 2 12 2z" />
        </svg>
      </div>
      <span className="font-bold text-gray-800 text-sm">
        <span className="text-red-600">Blood Bank</span> Management System
      </span>
    </div>
  );
}