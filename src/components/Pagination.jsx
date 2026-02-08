export default function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }) {
  const pageNumbers = []

  for (let i = 1; i <= Math.ceil(totalItems / itemsPerPage); i++) {
    pageNumbers.push(i)
  }

  if (pageNumbers.length <= 1) return null // no pagination needed

  return (
    <div className="flex justify-center mt-6 space-x-2">
      {pageNumbers.map(num => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`px-3 py-1 rounded ${num === currentPage ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          {num}
        </button>
      ))}
    </div>
  )
}
