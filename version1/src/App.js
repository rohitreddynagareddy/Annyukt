import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PageContent from './components/PageContent';
import { Modal, SendAlertModalContent, GenerateOfferModalContent, AlertDetailModalContent } from './components/Modal';
import { callGeminiApi, api_fetchAgriStack, api_fetchAlternativeData, api_runCreditModel } from './api/api';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [farmerIdInput, setFarmerIdInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Assessing farmer data...');
  const [modal, setModal] = useState({ isOpen: false, title: '', content: null });
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [xaiSummary, setXaiSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  const handleSearch = async () => {
    if (!farmerIdInput) return;
    setLoading(true);
    setSelectedFarmer(null);
    setXaiSummary('');

    try {
      const agriData = await api_fetchAgriStack(farmerIdInput, setLoadingText);
      const altData = await api_fetchAlternativeData(agriData.location, setLoadingText);
      const modelResult = await api_runCreditModel(agriData, altData, setLoadingText);

      const finalFarmerData = {
        id: farmerIdInput,
        name: agriData.name,
        location: agriData.location,
        agriStack: {
          farmerId: agriData.farmerId,
          landRecords: agriData.landRecords,
          cropRegistry: agriData.cropRegistry,
          consent: agriData.consent,
        },
        ...modelResult,
        dataSources: [
          { name: 'Agri Stack (Land, Crop)', status: 'Verified', color: 'text-green-500' },
          { name: 'Govt. Weather API', status: 'Real-time', color: 'text-blue-500' },
          { name: 'ISRO Satellite Data', status: 'Analyzed', color: 'text-purple-500' },
          { name: 'FPO Membership DB', status: 'Verified', color: 'text-green-500' },
        ]
      };

      setSelectedFarmer(finalFarmerData);
    } catch (error) {
      console.error("Error fetching farmer data:", error);
    } finally {
      setLoading(false);
      setLoadingText('Assessing farmer data...');
    }
  };

  const handleGenerateSummary = async () => {
    if (!selectedFarmer) return;
    setIsSummaryLoading(true);
    setXaiSummary('');

    const factors = selectedFarmer.xaiFactors
      .map(f => `(${f.impact}) ${f.text}`)
      .join(', ');

    const prompt = `
      You are a senior loan officer at an agricultural bank.
      A farmer, ${selectedFarmer.name}, has a credit score of ${selectedFarmer.creditScore} (${selectedFarmer.scoreStatus}).
      The key factors are: ${factors}.
      Write a brief, polite, and easy-to-understand summary (2-3 sentences) for a loan officer to communicate this to the farmer.
      Explain *why* they were approved and briefly mention the one minor risk factor in a positive light (e.g., "something to monitor").
    `;

    const summary = await callGeminiApi(prompt);
    setXaiSummary(summary);
    setIsSummaryLoading(false);
  };

  const openModal = (title, content, data = null) => {
    if (content === 'viewAlert' && data) {
      setSelectedAlert(data);
    }
    setModal({ isOpen: true, title, content });
  };

  const closeModal = () => {
    setModal({ isOpen: false, title: '', content: null });
    setSelectedAlert(null);
  };

  const renderModalContent = () => {
    if (modal.content === 'sendAlert') {
      return <SendAlertModalContent
                farmer={selectedFarmer}
                closeModal={closeModal}
                callGeminiApi={callGeminiApi}
             />;
    }
    if (modal.content === 'generateOffer') {
      return <GenerateOfferModalContent farmer={selectedFarmer} closeModal={closeModal} />;
    }
    if (modal.content === 'viewAlert') {
      return <AlertDetailModalContent
                alert={selectedAlert}
                closeModal={closeModal}
                callGeminiApi={callGeminiApi}
             />;
    }
    return null;
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 font-inter">
      <Sidebar currentPage={page} setPage={setPage} />
      <div className="flex-1 flex flex-col overflow-auto">
        <Header />
        <main className="flex-1 p-6 md:p-10">
          <PageContent
            page={page}
            setPage={setPage}
            selectedFarmer={selectedFarmer}
            farmerIdInput={farmerIdInput}
            setFarmerIdInput={setFarmerIdInput}
            handleSearch={handleSearch}
            loading={loading}
            loadingText={loadingText}
            openModal={openModal}
            xaiSummary={xaiSummary}
            isSummaryLoading={isSummaryLoading}
            handleGenerateSummary={handleGenerateSummary}
          />
        </main>
        {modal.isOpen && (
          <Modal title={modal.title} onClose={closeModal}>
            {renderModalContent()}
          </Modal>
        )}
      </div>
    </div>
  );
}
