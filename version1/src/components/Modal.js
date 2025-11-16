import React, { useState } from 'react';
import { X, Send, Loader2, Sparkles } from 'lucide-react';

export const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
    <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl m-4">
      <div className="flex justify-between items-center p-6 border-b">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  </div>
);

export const SendAlertModalContent = ({ farmer, closeModal, callGeminiApi }) => {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateMessage = async () => {
    setIsLoading(true);
    const prompt = `
      Act as a loan officer. A farmer named ${farmer.name} has a pre-approved loan offer of ${farmer.creditLimit}.
      Write a very simple, polite, and encouraging message to him in Hindi (using Hindi script).
      Inform him of the pre-approved offer and tell him to visit the nearest bank branch or use the Agri-Mitra app to know more.
      Keep it under 50 words.
    `;
    const generatedMessage = await callGeminiApi(prompt);
    setMessage(generatedMessage);
    setIsLoading(false);
  };

  return (
    <div className="space-y-4">
      <p>Sending alert to: <span className="font-semibold">{farmer.name} ({farmer.id})</span></p>

      <button
        onClick={handleGenerateMessage}
        disabled={isLoading}
        className="flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-purple-700 bg-purple-100 rounded-lg hover:bg-purple-200 disabled:bg-gray-100 disabled:text-gray-400"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
        ) : (
          <Sparkles className="w-4 h-4 mr-1.5" />
        )}
        {isLoading ? 'Generating...' : '✨ Generate Farmer Message (Hindi)'}
      </button>

      <textarea
        className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Type your message or generate one..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <div className="flex justify-end space-x-3">
        <button onClick={closeModal} className="px-5 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200">
          Cancel
        </button>
        <button className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700">
          <Send className="w-4 h-4 inline -mt-1 mr-2" />
          Send Alert
        </button>
      </div>
    </div>
  );
};

export const GenerateOfferModalContent = ({ farmer, closeModal }) => (
  <div className="space-y-4">
    <p className="text-lg">Are you sure you want to generate a pre-approved offer for <span className="font-semibold">{farmer.name}</span>?</p>
    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
      <h4 className="font-semibold text-green-800">Offer Details:</h4>
      <p>Amount: <span className="font-bold">{farmer.creditLimit}</span></p>
      <p>Score: <span className="font-bold">{farmer.creditScore} (Pre-Approved)</span></p>
    </div>
    <div className="flex justify-end space-x-3">
      <button onClick={closeModal} className="px-5 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200">
        Cancel
      </button>
      <button className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700">
        Confirm & Send Offer
      </button>
    </div>
  </div>
);

export const AlertDetailModalContent = ({ alert, closeModal, callGeminiApi }) => {
  const [plan, setPlan] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!alert) return null;

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setPlan('');
    const staticActions = alert.suggestedActions.join(', ');
    const prompt = `
      You are a senior risk mitigation analyst for an agri-credit portfolio.
      A "${alert.severity} ${alert.type}" warning has been issued for "${alert.location}".
      Details: "${alert.details}".
      The current basic suggested actions are: "${staticActions}".
      Generate a more detailed, step-by-step internal action plan for the bank's team.
      Include who to contact (e.g., 'FPO leaders', 'field agents'), what data to monitor ('track soil moisture daily'),
      and potential financial instruments to prepare (e.g., 'prepare for loan restructure requests').
      Format the plan as a bulleted list, with each item starting with a '*' or '-'.
    `;
    const generatedPlan = await callGeminiApi(prompt);
    setPlan(generatedPlan);
    setIsLoading(false);
  };

  const Icon = alert.icon;
  let severityClass = 'bg-gray-100 text-gray-800';
  if (alert.severity === 'High') severityClass = 'bg-yellow-100 text-yellow-800';
  if (alert.severity === 'Medium') severityClass = 'bg-green-100 text-green-800';
  if (alert.severity === 'Critical') severityClass = 'bg-red-100 text-red-800';

  return (
    <div className="space-y-4">
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-full ${severityClass} mt-1`}>
          <Icon className={`w-6 h-6 ${alert.color}`} />
        </div>
        <div>
          <h4 className="text-lg font-semibold">
            {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} Warning
          </h4>
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${severityClass}`}>
            {alert.severity} Severity
          </span>
          <p className="text-sm text-gray-500 mt-1">Location: {alert.location}</p>
        </div>
      </div>

      <div className="space-y-2">
        <h5 className="font-semibold text-gray-700">Details:</h5>
        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border">
          {alert.details || alert.text}
        </p>
      </div>

      {alert.suggestedActions && (
        <div className="space-y-2">
          <h5 className="font-semibold text-gray-700">Suggested Actions:</h5>
          <ul className="list-disc list-inside space-y-1">
            {alert.suggestedActions.map((action, index) => (
              <li key={index} className="text-sm text-gray-600">{action}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-2 pt-2">
        <button
          onClick={handleGeneratePlan}
          disabled={isLoading}
          className="flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-purple-700 bg-purple-100 rounded-lg hover:bg-purple-200 disabled:bg-gray-100 disabled:text-gray-400"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
          ) : (
            <Sparkles className="w-4 h-4 mr-1.5" />
          )}
          {isLoading ? 'Generating...' : '✨ Generate Detailed Action Plan'}
        </button>
        {isLoading && (
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
            <p className="ml-3 text-sm text-gray-600">Generating AI action plan...</p>
          </div>
        )}
        {plan && !isLoading && (
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h5 className="font-semibold text-purple-800 mb-2">AI-Generated Action Plan:</h5>
            <div className="text-sm text-purple-800 space-y-1">
              {plan.split('\n').filter(line => line.trim() !== '').map((line, index) => {
                const isBullet = line.trim().startsWith('*') || line.trim().startsWith('-');
                return (
                  <div key={index} className={`flex ${isBullet ? 'items-start' : ''}`}>
                    {isBullet && <span className="mr-2 mt-1 flex-shrink-0">•</span>}
                    <p className="flex-1">
                      {isBullet ? line.trim().substring(1).trim() : line}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button onClick={closeModal} className="px-5 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200">
          Close
        </button>
        <button className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700">
          Notify Team
        </button>
      </div>
    </div>
  );
};
