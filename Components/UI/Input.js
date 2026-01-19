"use client"

export default function Input({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder = "",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                 focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                 bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                 placeholder-gray-400 dark:placeholder-gray-500
                 transition-all duration-200
                 disabled:opacity-50 disabled:cursor-not-allowed
                 ${className}`}
        {...props}
      />
    </div>
  )
}
