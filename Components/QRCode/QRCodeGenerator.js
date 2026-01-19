"use client"

import { useState } from "react"
import QRCodeInput from "./QRCodeInput"
import QRCodeDisplay from "./QRCodeDisplay"
import { generateQRCode } from "../../utils/api"

export default function QRCodeGenerator() {
  const [qrData, setQrData] = useState("")
  const [qrCodeUrl, setQrCodeUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [inputData, setInputData] = useState("")
  const [boxSize, setBoxSize] = useState(10)
  const [border, setBorder] = useState(4)
  const [errorCorrection, setErrorCorrection] = useState("M")
  const [filename, setFilename] = useState("")

  const handleGenerate = async (data, options = {}) => {
    if (!data.trim()) {
      setError("Please enter some text or URL")
      setSuccess("")
      return
    }

    setIsLoading(true)
    setError("")
    setSuccess("")
    setQrData(data)

    try {
      const blob = await generateQRCode(data, options)
      const url = URL.createObjectURL(blob)

      // Clean up previous URL if exists
      if (qrCodeUrl) {
        URL.revokeObjectURL(qrCodeUrl)
      }

      setQrCodeUrl(url)
      setSuccess("QR code generated successfully!")

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000)
    } catch (err) {
      setError(
        err.message ||
          "Failed to generate QR code. Make sure the backend is running on http://localhost:8000"
      )
      setQrCodeUrl("")
      setSuccess("")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = () => {
    if (!qrCodeUrl) return

    try {
      const link = document.createElement("a")
      link.href = qrCodeUrl

      // Use custom filename if provided, otherwise generate one
      const downloadFilename = filename.trim()
        ? `${filename.trim()}.png`
        : `qrcode-${Date.now()}.png`

      link.download = downloadFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      console.log("QR code downloaded successfully")
    } catch (err) {
      setError("Failed to download QR code. Please try again.")
      console.error("Download error:", err)
    }
  }

  const handleClear = () => {
    // Clear all state
    setQrData("")
    setQrCodeUrl("")
    setError("")
    setSuccess("")
    setInputData("")
    setBoxSize(10)
    setBorder(4)
    setErrorCorrection("M")
    setFilename("")

    // Clean up URL
    if (qrCodeUrl) {
      URL.revokeObjectURL(qrCodeUrl)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            QR Code Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Generate QR codes for URLs, text, or any data instantly
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <QRCodeInput
                onGenerate={handleGenerate}
                isLoading={isLoading}
                error={error}
                success={success}
                inputData={inputData}
                setInputData={setInputData}
                boxSize={boxSize}
                setBoxSize={setBoxSize}
                border={border}
                setBorder={setBorder}
                errorCorrection={errorCorrection}
                setErrorCorrection={setErrorCorrection}
                filename={filename}
                setFilename={setFilename}
                onClear={handleClear}
              />
            </div>

            {/* Display Section */}
            <div className="space-y-6">
              <QRCodeDisplay
                qrCodeUrl={qrCodeUrl}
                qrData={qrData}
                isLoading={isLoading}
                onDownload={handleDownload}
                onClear={handleClear}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
