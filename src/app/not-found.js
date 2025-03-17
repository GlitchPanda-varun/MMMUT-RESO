import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-200">404</h1>
                <div className="mt-4">
                    <h2 className="text-2xl font-semibold text-gray-100">Page Not Found</h2>
                    <p className="mt-2 text-gray-400">
                        Sorry, we couldn't find the page you're looking for.
                    </p>
                </div>
                <div className="mt-8">
                    <Link
                        href="/"
                        className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
} 