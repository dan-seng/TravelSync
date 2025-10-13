
export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-950 mb-4"></div>
      <p className="text-lg text-gray-300">Loading...</p>
    </div>
  );
}
