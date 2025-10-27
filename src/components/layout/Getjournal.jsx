import React, { useEffect } from 'react'
import { UseMycontext } from '../../context/context'

const Getjournal = () => {
    const {getjounal , jounals} = UseMycontext()

    useEffect(() =>{
        getjounal()
    },[])
    console.log(jounals)
  return (
  <section className="py-12 bg-gradient-to-b from-blue-50 to-white">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
      Your Journal Entries
    </h2>

    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {jounals.map((jou, i) => {
        // ✅ Format date nicely
        const date = new Date(jou.createdAt);
        const formattedDate = date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });

        return (
          <div
            key={i}
            className="bg-white border border-gray-100 shadow-sm hover:shadow-xl rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
          >
            {/* Image */}
            {jou.image && (
              <div className="relative">
                <img
                  src={jou.image}
                  alt={jou.mood}
                  className="w-full h-48  object-contain "
                />
                {/* Overlay badge */}
                <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {jou.mood.toUpperCase()}
                </span>
              </div>
            )}

            {/* Content */}
            <div className="p-5 flex flex-col gap-2">
              {/* Date */}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-4 h-4 text-blue-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10m-11 8h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {formattedDate}
                </span>
              </div>

              {/* Highlight */}
              {jou.highlight && (
                <h3 className="text-lg font-semibold text-gray-800 mt-1">
                  {jou.highlight}
                </h3>
              )}

              {/* Thoughts */}
              <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                {jou.thoughts}
              </p>

              {/* Mistake */}
              {jou.mistake && (
                <p className="text-sm text-red-500 mt-1">
                  <span className="font-medium text-gray-700">Mistake:</span>{" "}
                  {jou.mistake}
                </p>
              )}

              {/* Footer Mood + Button */}
              <div className="flex justify-between items-center mt-4">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    jou.mood === "happy"
                      ? "bg-green-100 text-green-600"
                      : jou.mood === "sad"
                      ? "bg-blue-100 text-blue-600"
                      : jou.mood === "angry"
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {jou.mood}
                </span>

                <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

  )
}

export default Getjournal