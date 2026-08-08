import React, { useState } from "react";

export const Modal = ({ error, state }) => {
  console.log(error);
  const [open, setOpen] = useState(state);
  const handleClose = () => setOpen(!state);
  console.log(error);
  return (
    open && (
      <div
        id="default-modal"
        tabIndex="-1"
        aria-hidden="true"
        className="flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative p-4 w-full max-w-2xl max-h-full">
          {/* <!-- Modal content --> */}
          <div className="relative rounded-lg shadow border bg-primary-200">
            {/* <!-- Modal header --> */}
            <div className="flex items-center rounded-lg justify-between p-4 md:p-5 bg-primary-200">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Error!
              </h3>
              <button
                type="button"
                className="bg-transparent bg-primary-100 text-white"
                data-modal-hide="default-modal"
                onClick={handleClose}
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>
              <div className="w-full border-t"></div>
            {/* <!-- Modal body --> */}
            <div className="p-4 md:p-5 rounded-lg space-y-8 bg-primary-200 my-auto">
              <div className="h-20 flex items-center justify-center">
                <p className="text-lg leading-relaxed text-white flex items-center">
                  {error}
                </p>
              </div>
              {/* <!-- Modal footer --> */}
              <div className="flex justify-end p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
                <button
                  data-modal-hide="default-modal"
                  type="button"
                  className="text-white bg-primary-100 border rounded-lg p-2"
                  onClick={handleClose}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};
