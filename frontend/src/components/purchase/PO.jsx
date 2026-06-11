



import React, { useState, useEffect } from 'react';

const PO = () => {
  const [requests, setRequests] = useState([]);
  const [supervisors, setSupervisors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedQuotation, setSelectedQuotation] = useState('');
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [generateLoading, setGenerateLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [showSuccessBox, setShowSuccessBox] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/get-po-data`);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        if (data && Array.isArray(data.data)) {
          setRequests(data.data);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (error) {
        console.error('Error fetching requests:', error);
        setError('Data not available');
        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    const fetchSupervisors = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/get-othersheet-data`);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        setSupervisors(data);
      } catch (error) {
        console.error('Error fetching supervisors:', error);
        setSupervisors([]);
      }
    };

    fetchRequests();
    fetchSupervisors();
  }, []);

  const uniqueQuotations = [...new Set(requests.map(r => r.QUOTATION_NO_5).filter(Boolean))];

  const handleNext = () => {
    if (selectedQuotation) {
      setDetailsLoading(true);
      const items = requests.filter(r => r.QUOTATION_NO_5 === selectedQuotation);
      setSelectedItems(items);
      setStep(2);
      setDetailsLoading(false);
    }
  };

  const handleGeneratePO = async () => {
    if (!expectedDeliveryDate || !selectedItems.length) {
      alert('Please fill in all required fields.');
      return;
    }

    setGenerateLoading(true);

    const siteName = selectedItems[0]?.Site_Name || 'N/A';
    const supervisorNameFromExcel = selectedItems[0]?.Site_Location || 'N/A';

    const matchedSupervisor = supervisors.find(s =>
      String(s.Site_Name || '').trim() === String(siteName).trim()
    );

    const supervisorName = matchedSupervisor?.Supervisor || supervisorNameFromExcel;
    const supervisorContact = matchedSupervisor?.Contact_No || '-';
    const siteLocation = matchedSupervisor?.Site_Location || '-';
    const finalSiteLocation = siteLocation !== '-' ? siteLocation : 'Not Available';

    const poData = {
      quotationNo: selectedQuotation,
      expectedDeliveryDate,
      items: selectedItems.map(item => ({
        uid: item.UID,
        materialName: item.Material_Name,
        remark: item.Remark5 ? String(item.Remark5).trim() : '',
        vendorFirm: item.Vendor_Firm_Name_5 || 'N/A',
        rate: item.Rate_5,
        discount: item.DISCOUNT_5 || '0',
        cgst: item.CGST_5,
        sgst: item.SGST_5,
        igst: item.IGST_5,
        finalRate: item.FINAL_RATE_5,
        quantity: item.REVISED_QUANTITY_2,
        unit: item.Unit_Name,
        totalValue: item.TOTAL_VALUE_5,
        transportRequired: item.IS_TRANSPORT_REQUIRED,
        expectedTransport: item.EXPECTED_TRANSPORT_CHARGES,
        indentNo: item.INDENT_NUMBER_3,
      })),
      siteName,
      siteLocation: finalSiteLocation,
      supervisorName,
      supervisorContact,
      vendorName: selectedItems[0]?.Vendor_Firm_Name_5 || 'N/A',
      vendorAddress: selectedItems[0]?.Vendor_Address_5 || 'N/A',
      vendorGST: selectedItems[0]?.Vendor_GST_No_5 || 'N/A',
      vendorContact: selectedItems[0]?.Vendor_Contact_5 || 'N/A',
    };

    console.log(poData)
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/create-po`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(poData),
      });

      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const result = await response.json();

      if (result.pdfUrl) {
        setPdfUrl(result.pdfUrl);
        setShowModal(false);
        setSelectedQuotation('');
        setExpectedDeliveryDate('');
        setSelectedItems([]);
        setShowSuccessBox(true);

        // Refresh data
        const refresh = async () => {
          try {
            setLoading(true);
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/get-po-data`);
            if (!res.ok) throw new Error('Network error');
            const data = await res.json();
            if (data && Array.isArray(data.data)) setRequests(data.data);
          } catch (err) {
            setError('Failed to refresh');
          } finally {
            setLoading(false);
          }
        };
        await refresh();
      }
    } catch (error) {
      console.error('Error generating PO:', error);
      alert('Failed to generate PO.');
    } finally {
      setGenerateLoading(false);
    }
  };

  const handleShare = async (url) => {
    if (!url) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'PO PDF', text: 'Here is the PO.', url });
        return;
      } catch (err) { /* fallback */ }
    }
    try {
      await navigator.clipboard.writeText(url);
      alert('PDF URL copied!');
    } catch (err) {
      alert('Copy failed. Copy manually.');
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <button
          onClick={() => {
            setShowModal(true);
            setStep(1);
            setSelectedQuotation('');
            setExpectedDeliveryDate('');
            setSelectedItems([]);
            setPdfUrl(null);
            setShowSuccessBox(false);
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create PO
        </button>
      </div>

      {showSuccessBox && pdfUrl && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">PO Generated Successfully!</h3>
          <div className="flex items-center space-x-4">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              View PDF
            </a>
            <button onClick={() => handleShare(pdfUrl)} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Share
            </button>
          </div>
          <button onClick={() => setShowSuccessBox(false)} className="mt-2 text-sm text-gray-600 hover:underline">
            Close
          </button>
        </div>
      )}

      {/* Main Table - unchanged */}
      <div className="bg-white border border-gray-300 rounded shadow-sm">
        {/* ... your existing table code remains exactly the same ... */}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl max-h-[80vh] overflow-y-auto relative">
            <button onClick={() => setShowModal(false)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl">×</button>

            {step === 1 && (
              <>
                <h2 className="text-lg font-semibold mb-4">Select Quotation Number</h2>
                <label className="block mb-2 text-sm text-gray-700">Quotation Number *</label>
                <select
                  value={selectedQuotation}
                  onChange={(e) => setSelectedQuotation(e.target.value)}
                  className="w-full p-2 border border-blue-500 rounded mb-4"
                >
                  <option>-- Select Quotation Number --</option>
                  {uniqueQuotations.map((q) => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
                <div className="flex justify-end">
                  <button onClick={handleNext} disabled={!selectedQuotation} className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400">
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-lg font-semibold mb-4">Purchase Order Details</h2>
                <label className="block mb-2 text-sm text-gray-700">Expected Delivery Date *</label>
                <input
                  type="date"
                  value={expectedDeliveryDate}
                  onChange={(e) => setExpectedDeliveryDate(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded mb-4"
                />

                {detailsLoading ? (
                  <div className="flex items-center justify-center mb-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
                    <p className="text-gray-600">Loading PO details...</p>
                  </div>
                ) : selectedItems.length > 0 ? (
                  selectedItems.map((item, index) => (
                    <div key={index} className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h3 className="font-semibold mb-2 text-gray-800">
                        Material: {item.Material_Name} (UID: {item.UID})
                      </h3>
                      {item.Remark5 && (
                        <p className="text-xs text-gray-600 italic mb-3 bg-gray-100 px-2 py-1 rounded">
                          Remark: {item.Remark5}
                        </p>
                      )}
                      <table className="w-full text-sm border border-gray-300">
                        <thead className="bg-gray-200">
                          <tr className="text-left text-gray-700">
                            <th className="p-2">VENDOR FIRM</th>
                            <th className="p-2">RATE</th>
                            <th className="p-2">CGST</th>
                            <th className="p-2">SGST</th>
                            <th className="p-2">IGST</th>
                            <th className="p-2">FINAL RATE</th>
                            <th className="p-2">QTY</th>
                            <th className="p-2">TOTAL VALUE</th>
                            <th className="p-2">TRANSPORT</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-white">
                            <td className="p-2">{item.Vendor_Firm_Name_5}</td>
                            <td className="p-2">{item.Rate_5}</td>
                            <td className="p-2">{item.CGST_5}%</td>
                            <td className="p-2">{item.SGST_5}%</td>
                            <td className="p-2">{item.IGST_5}%</td>
                            <td className="p-2">{item.FINAL_RATE_5}</td>
                            <td className="p-2">{item.REVISED_QUANTITY_2}</td>
                            <td className="p-2">{item.TOTAL_VALUE_5}</td>
                            <td className="p-2">{item.EXPECTED_TRANSPORT_CHARGES}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No details available.</p>
                )}

                <div className="flex justify-between mt-6">
                  <button onClick={() => setStep(1)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded">
                    Previous
                  </button>
                  <button
                    onClick={handleGeneratePO}
                    disabled={generateLoading || !expectedDeliveryDate}
                    className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
                  >
                    {generateLoading ? 'Generating...' : 'Generate PO'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PO;