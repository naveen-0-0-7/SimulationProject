import Model from '@/Model'
import okCard from './pics/okCard.png'
export default function OkCard({ confirmed, onCancle, onConfirm }) {
  return (
    <>
      {confirmed && (
        <Model>
          <div className="relative mx-auto flex max-w-xl items-center gap-6 rounded-2xl bg-white p-6 shadow-lg ">
            <img
              className="flex-shirnk-0 mb-4 w-40 object-contain opacity-90 md:mb-0 md:h-auto md:w-48"
              src={okCard}
              alt=""
            ></img>
            <div className="flex flex-col md:p-4">
              <h5 className="mb-2 text-xl font-semibold text-gray-800">
                Confirm Model Training
              </h5>
              <p className="mb-6 text-sm leading-relaxed text-gray-600">
                Your data is ready. Click confirm to begin training the machine
                learning model using the uploaded file. You’ll be notified once
                the process is complete.
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onConfirm}
                  className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 focus:ring-2 focus:ring-gray-400 focus:outline-none"
                >
                  Confirm
                  <svg
                    className="h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 12H5m14 0-4 4m4-4-4-4"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onCancle}
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:text-gray-900"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </Model>
      )}
    </>
  )
}
