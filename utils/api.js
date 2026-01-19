// API utility functions
import { getApiUrl, API_CONFIG } from "../config/api"

/**
 * Generate QR code by calling the backend API
 * @param {string} data - Data to encode in QR code
 * @param {Object} options - QR code options
 * @param {number} options.boxSize - Box size in pixels (1-50)
 * @param {number} options.border - Border thickness in boxes (1-10)
 * @param {string} options.errorCorrection - Error correction level (L, M, Q, H)
 * @returns {Promise<Blob>} - QR code image blob
 */
export async function generateQRCode(data, options = {}) {
  const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.GENERATE_QR), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: data,
      box_size: options.boxSize || 10,
      border: options.border || 4,
      error_correction: options.errorCorrection || "M",
    }),
  })

  if (!response.ok) {
    // Try to parse error message from backend
    let errorMessage = "Failed to generate QR code"
    try {
      const errorData = await response.json()
      errorMessage = errorData.detail || errorMessage
    } catch {
      // If response is not JSON, use status text
      errorMessage = response.statusText || errorMessage
    }
    throw new Error(errorMessage)
  }

  return await response.blob()
}

/**
 * Check if backend API is healthy
 * @returns {Promise<boolean>}
 */
export async function checkApiHealth() {
  try {
    const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.HEALTH))
    return response.ok
  } catch {
    return false
  }
}
