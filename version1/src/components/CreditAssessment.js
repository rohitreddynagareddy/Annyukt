import React from 'react';
import { Search, Loader2, MapPin, Sparkles, CheckCircle2, PlusCircle, MinusCircle } from 'lucide-react';

const CreditAssessment = ({
  selectedFarmer,
  farmerIdInput,
  setFarmerIdInput,
  handleSearch,
  loading,
  loadingText,
  openModal,
  xaiSummary,
  isSummaryLoading,
  handleGenerateSummary
}) => (
  <div className="space-y-8">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Farmer Credit Passport</h2>
      <div className="flex space-x-4">
        <input
          type="text"
          value={farmerIdInput}
          onChange={(e) => setFarmerIdInput(e.target.value)}
          placeholder="Enter Farmer ID (e.g., FMR100234)"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-400 flex items-center justify-center"
        >
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
          <span className="ml-2">{loading ? 'Assessing...' : 'Assess'}</span>
        </button>
      </div>
    </div>

    {loading && (
      <div className="flex justify-center items-center p-12">
        <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
        <p className="ml-4 text-lg text-gray-600">{loadingText}</p>
      </div>
    )}

    {selectedFarmer && (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 bg-gray-50 border-b flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{selectedFarmer.name}</h3>
            <p className="text-gray-600"><MapPin className="w-4 h-4 inline -mt-1" /> {selectedFarmer.location}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-medium text-gray-600">Credit Score</p>
            <p className={`text-5xl font-bold ${selectedFarmer.scoreStatus === 'Pre-Approved' ? 'text-green-600' : 'text-red-600'}`}>
              {selectedFarmer.creditScore}
            </p>
            <p className={`text-sm font-semibold ${selectedFarmer.scoreStatus === 'Pre-Approved' ? 'text-green-600' : 'text-red-600'}`}>
              {selectedFarmer.scoreStatus} (Limit: {selectedFarmer.creditLimit})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t">
          <div className="p-6 space-y-4 col-span-1 md:border-r">
            <h4 className="text-lg font-semibold text-gray-800">Farmer Details</h4>
            <InfoItem label="Farmer ID" value={selectedFarmer.agriStack.farmerId} verified />
            <InfoItem label="Land Records" value={selectedFarmer.agriStack.landRecords} verified />
            <InfoItem label="Crop Registry" value={selectedFarmer.agriStack.cropRegistry} verified />
            <InfoItem label="Consent" value={selectedFarmer.agriStack.consent} verified />

            <h4 className="text-lg font-semibold text-gray-800 pt-4">Live Data Sources</h4>
            <div className="space-y-2">
              {selectedFarmer.dataSources.map((source) => (
                <DataSourceItem key={source.name} source={source} />
              ))}
            </div>
          </div>

          <div className="p-6 space-y-4 col-span-1 md:col-span-2">
            <div className="flex justify-between items-center">
              <h4 className="text-lg font-semibold text-gray-800">Explainable AI (XAI) Factors</h4>
              <button
                onClick={handleGenerateSummary}
                disabled={isSummaryLoading}
                className="flex items-center px-3 py-1.5 text-xs font-medium text-purple-700 bg-purple-100 rounded-full hover:bg-purple-200 disabled:bg-gray-100 disabled:text-gray-400"
              >
                {isSummaryLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                ) : (
                  <Sparkles className="w-4 h-4 mr-1.5" />
                )}
                {isSummaryLoading ? 'Generating...' : '✨ Summarize Factors'}
              </button>
            </div>
            <p className="text-sm text-gray-600">
              Key factors from Agri Stack, satellite, and weather data influencing this score.
            </p>

            {isSummaryLoading && (
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                <p className="ml-3 text-sm text-gray-600">Generating AI summary...</p>
              </div>
            )}
            {xaiSummary && !isSummaryLoading && (
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-800">{xaiSummary}</p>
              </div>
            )}

            <div className="space-y-3 pt-2">
              {selectedFarmer.xaiFactors.map((factor) => (
                <XaiFactor key={factor.text} factor={factor} />
              ))}
            </div>

            <div className="flex space-x-4 pt-6 border-t mt-6">
              <button
                onClick={() => openModal('Generate Pre-Approved Offer', 'generateOffer')}
                className="flex-1 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700"
              >
                Generate Pre-Approved Offer
              </button>
              <button
                onClick={() => openModal('Send Farmer Alert', 'sendAlert')}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700"
              >
                Send Farmer Alert
              </button>
              <button className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200">
                Request Manual Review
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
);

const DataSourceItem = ({ source }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-gray-700">{source.name}</span>
    <span className={`font-medium ${source.color}`}>
      {source.status}
    </span>
  </div>
);

const InfoItem = ({ label, value, verified = false }) => (
  <div className="text-sm">
    <p className="text-gray-500">{label}</p>
    <div className="flex items-center">
      <p className="text-gray-800 font-medium">{value}</p>
      {verified && <CheckCircle2 className="w-4 h-4 text-green-500 ml-2" />}
    </div>
  </div>
);

const XaiFactor = ({ factor }) => (
  <div className={`flex items-start space-x-3 p-3 rounded-lg ${factor.impact === 'positive' ? 'bg-green-50' : 'bg-red-50'}`}>
    {factor.impact === 'positive' ? (
      <PlusCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
    ) : (
      <MinusCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
    )}
    <p className="text-sm text-gray-700">{factor.text}</p>
  </div>
);

export default CreditAssessment;
