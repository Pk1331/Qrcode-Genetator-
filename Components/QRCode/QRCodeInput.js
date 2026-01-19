"use client"

import { useState, useEffect } from "react"
import Button from "../UI/Button"
import Input from "../UI/Input"

export default function QRCodeInput({
  onGenerate,
  isLoading,
  error,
  success,
  inputData: externalInputData,
  setInputData: setExternalInputData,
  boxSize: externalBoxSize,
  setBoxSize: setExternalBoxSize,
  border: externalBorder,
  setBorder: setExternalBorder,
  errorCorrection: externalErrorCorrection,
  setErrorCorrection: setExternalErrorCorrection,
  filename: externalFilename,
  setFilename: setExternalFilename,
  onClear: onClearInput,
}) {
  const [inputData, setInputData] = useState(externalInputData || "")
  const [boxSize, setBoxSize] = useState(externalBoxSize || 10)
  const [border, setBorder] = useState(externalBorder || 4)
  const [errorCorrection, setErrorCorrection] = useState(
    externalErrorCorrection || "M"
  )
  const [filename, setFilename] = useState(externalFilename || "")

  // Sync with external state when it changes
  useEffect(() => {
    if (externalInputData !== undefined) setInputData(externalInputData)
  }, [externalInputData])

  useEffect(() => {
    if (externalBoxSize !== undefined) setBoxSize(externalBoxSize)
  }, [externalBoxSize])

  useEffect(() => {
    if (externalBorder !== undefined) setBorder(externalBorder)
  }, [externalBorder])

  useEffect(() => {
    if (externalErrorCorrection !== undefined)
      setErrorCorrection(externalErrorCorrection)
  }, [externalErrorCorrection])

  useEffect(() => {
    if (externalFilename !== undefined) setFilename(externalFilename)
  }, [externalFilename])

  const handleInputDataChange = (value) => {
    setInputData(value)
    if (setExternalInputData) setExternalInputData(value)
  }

  const handleBoxSizeChange = (value) => {
    const numValue = Number(value)
    if (numValue >= 1 && numValue <= 50) {
      setBoxSize(numValue)
      if (setExternalBoxSize) setExternalBoxSize(numValue)
    }
  }

  const handleBorderChange = (value) => {
    const numValue = Number(value)
    if (numValue >= 1 && numValue <= 10) {
      setBorder(numValue)
      if (setExternalBorder) setExternalBorder(numValue)
    }
  }

  const handleErrorCorrectionChange = (value) => {
    setErrorCorrection(value)
    if (setExternalErrorCorrection) setExternalErrorCorrection(value)
  }

  const handleFilenameChange = (value) => {
    setFilename(value)
    if (setExternalFilename) setExternalFilename(value)
  }

  // Use local state for display, but sync with external
  const currentInputData = inputData
  const currentBoxSize = boxSize
  const currentBorder = border
  const currentErrorCorrection = errorCorrection
  const currentFilename = filename

  const handleSubmit = (e) => {
    e.preventDefault()
    onGenerate(currentInputData, {
      boxSize: currentBoxSize,
      border: currentBorder,
      errorCorrection: currentErrorCorrection,
      filename: currentFilename,
    })
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Enter Your Data
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Text Input */}
        <div>
          <label
            htmlFor="qr-data"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Text or URL
          </label>
          <textarea
            id="qr-data"
            value={currentInputData}
            onChange={(e) => handleInputDataChange(e.target.value)}
            placeholder="Enter URL, text, or any data..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     placeholder-gray-400 dark:placeholder-gray-500
                     transition-all duration-200 resize-none"
            disabled={isLoading}
          />
        </div>

        {/* Box Size Option */}
        <div>
          <label
            htmlFor="box-size"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Box Size: {currentBoxSize}px
            <div className="group relative">
              <svg
                className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-help"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="absolute left-0 bottom-full mb-2 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                Size of each module/box in pixels. Larger values create bigger
                QR codes. Min: 1px, Max: 50px
              </div>
            </div>
          </label>
          <input
            id="box-size"
            type="number"
            min="1"
            max="50"
            value={currentBoxSize}
            onChange={(e) => handleBoxSizeChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     transition-all duration-200"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Min: 1px, Max: 50px - Controls the size of each QR code module
          </p>
        </div>

        {/* Border Option */}
        <div>
          <label
            htmlFor="border"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Border: {currentBorder} boxes
            <div className="group relative">
              <svg
                className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-help"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="absolute left-0 bottom-full mb-2 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                Border thickness in boxes around the QR code. Larger borders
                improve scanning. Min: 1, Max: 10
              </div>
            </div>
          </label>
          <input
            id="border"
            type="number"
            min="1"
            max="10"
            value={currentBorder}
            onChange={(e) => handleBorderChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     transition-all duration-200"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Min: 1, Max: 10 - Controls the white border thickness around the QR
            code
          </p>
        </div>

        {/* Error Correction Level */}
        <div>
          <label
            htmlFor="error-correction"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Error Correction Level
          </label>
          <select
            id="error-correction"
            value={currentErrorCorrection}
            onChange={(e) => handleErrorCorrectionChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     transition-all duration-200"
            disabled={isLoading}
          >
            <option value="L">Low (~7%)</option>
            <option value="M">Medium (~15%)</option>
            <option value="Q">Quartile (~25%)</option>
            <option value="H">High (~30%)</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Error correction helps recover data if the QR code is partially
            damaged or obscured. Higher levels provide better recovery but
            increase QR code complexity.
          </p>
        </div>

        {/* Filename Input */}
        <div>
          <label
            htmlFor="filename"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            File Name (Optional)
          </label>
          <input
            id="filename"
            type="text"
            value={currentFilename}
            onChange={(e) => handleFilenameChange(e.target.value)}
            placeholder="e.g., my-qrcode"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     placeholder-gray-400 dark:placeholder-gray-500
                     transition-all duration-200"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Leave empty to use auto-generated name
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div
            className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 
                        rounded-lg text-green-700 dark:text-green-400 text-sm flex items-center"
          >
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
                d="M5 13l4 4L19 7"
              />
            </svg>
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 
                        rounded-lg text-red-700 dark:text-red-400 text-sm flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Generate Button */}
        <Button
          type="submit"
          disabled={isLoading || !currentInputData.trim()}
          className="w-full"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
              Generating...
            </span>
          ) : (
            "Generate QR Code"
          )}
        </Button>
      </form>
    </div>
  )
}
