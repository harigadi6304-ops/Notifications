import React from "react";

const Notifications: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center p-10 box-border border border-gray-300 rounded-xl min-w-[50%] gap-4">
      <h1 className="text-4xl font-semibold text-[#0f172a] font-[roboto]">
        Notifications
      </h1>
      <div className="flex flex-row items-center gap-6 py-3 px-6 bg-[#0b69ff] w-full rounded-md">
        <img
          src="https://assets.ccbp.in/frontend/react-js/primary-icon-img.png"
          className="w-6 h-6 object-cover"
        />
        <p className="text-white text-md font-light font-[roboto]">Information Message</p>
      </div>
      <div className="flex flex-row items-center gap-6 py-3 px-6 bg-[#2dca73] w-full rounded-md">
        <img
          src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
          className="w-6 h-6 object-cover"
        />
        <p className="text-white text-md font-light font-[roboto]">Success Message</p>
      </div>
      <div className="flex flex-row items-center gap-6 py-3 px-6 bg-[#ffb800] w-full rounded-md">
        <img
          src="https://assets.ccbp.in/frontend/react-js/warning-icon-img.png"
          className="w-6 h-6 object-cover"
        />
        <p className="text-white text-md font-light font-[roboto]">Warning Message</p>
      </div>
      <div className="flex flex-row items-center gap-6 py-3 px-6 bg-[#ff0b37] w-full rounded-md">
        <img
          src="https://assets.ccbp.in/frontend/react-js/danger-icon-img.png"
          className="w-6 h-6 object-cover"
        />
        <p className="text-white text-md font-light font-[roboto]">Error Message</p>
      </div>
    </div>
  );
};

export default Notifications;
