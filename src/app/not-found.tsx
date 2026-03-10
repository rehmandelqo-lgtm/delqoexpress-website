export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-6xl font-black text-primary">404</h1>
        <h2 className="text-3xl font-bold text-gray-900">Page Not Found</h2>
        <p className="text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" className="btn inline-block">Back to Home</a>
      </div>
    </div>
  )
}
