import React from 'react';

const AlertItem = ({ alert, showAction = false, openModal }) => {
    const Icon = alert.icon;

    const handleAlertClick = () => {
      openModal('Alert Details', 'viewAlert', alert);
    };

    return (
      <div
        onClick={handleAlertClick}
        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 w-full text-left hover:bg-gray-100 transition-all cursor-pointer"
      >
        <div className="flex items-center space-x-3">
          <Icon className={`w-6 h-6 ${alert.color}`} />
          <div>
            <p className="font-medium text-gray-800">
              {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} Warning ({alert.severity})
            </p>
            <p className="text-sm text-gray-600">
              {alert.location} {alert.text ? `- ${alert.text}` : ''}
            </p>
          </div>
        </div>
        {showAction && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAlertClick();
            }}
            className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200 flex-shrink-0"
          >
            Take Action
          </button>
        )}
      </div>
    );
  };

  export default AlertItem;
