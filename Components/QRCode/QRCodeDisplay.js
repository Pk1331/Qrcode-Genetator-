"use client"

import Button from "../UI/Button"

export default function QRCodeDisplay({
  qrCodeUrl,
  qrData,
  isLoading,
  onDownload,
  onClear,
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        QR Code Preview
      </h2>

      <div className="space-y-6">
        {/* QR Code Display Area */}
        <div
          className="flex items-center justify-center min-h-[300px] bg-gray-50 dark:bg-gray-900 
                      rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700
                      p-8 transition-all duration-200"
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-4">
              <svg
                className="animate-spin h-12 w-12 text-blue-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <p className="text-gray-600 dark:text-gray-400">
                Generating QR code...
              </p>
            </div>
          ) : qrCodeUrl ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="relative bg-white p-4 rounded-lg shadow-lg group">
                <img
                  src={qrCodeUrl}
                  alt="Generated QR Code"
                  className="max-w-full h-auto"
                />
                {/* Download overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-lg transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button
                    onClick={onDownload}
                    className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-gray-100 transition-colors shadow-lg"
                    title="Click to download"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    <span>Download</span>
                  </button>
                </div>
              </div>
              {qrData && (
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center max-w-xs break-all">
                  <span className="font-medium">Data:</span> {qrData}
                </p>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-3 text-center">
              <svg
                className="w-16 h-16 text-gray-400 dark:text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                />
              </svg>
              <p className="text-gray-500 dark:text-gray-500">
                Your QR code will appear here
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {qrCodeUrl && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={onDownload}
                className="flex-1 bg-green-600 hover:bg-green-700 focus:ring-green-500 text-lg py-4"
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download
              </Button>
              <Button onClick={onClear} variant="outline" className="flex-1">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Clear
              </Button>
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              💡 Tip: Hover over the QR code to download directly
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
