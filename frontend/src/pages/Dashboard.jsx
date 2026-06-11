

// import React, { useState, useEffect } from 'react';
// import { User, FileText, ShoppingCart, DollarSign, Package, Truck, ChevronDown, LogOut, Menu, X, Users } from 'lucide-react';
// import { useNavigate, useLocation } from 'react-router-dom';

// import RequirementReceived from '../components/purchase/RequirementReceived';
// import ApproveRequired from '../components/purchase/ApproveRequired';
// import IndentToGetQuotation from '../components/purchase/IndentToGetQuotation';
// import BillingFMS from '../components/BillingFMS';
// import Take_Quotation from '../components/purchase/Take_Quotation';
// import Approval_Quotation from '../components/purchase/Approval_Quotation';
// import PO from '../components/purchase/PO';
// import Vendor_FollowUp_Material from '../components/purchase/Vendor_FollowUp_Material';
// import Material_Received from '../components/purchase/Material_Received';
// import Final_Material_Received from '../components/purchase/Final_Material_Received';
// import MRN from '../components/purchase/MRN';
// import BillCheckedData from '../components/purchase/BillCheckedData';
// import Vendor_followup_billing from '../components/purchase/Vendor_followup_billing';
// import Bill_Processing from '../components/purchase/Bill_Processing';
// import BillTallyData from '../components/purchase/BillTallyData';
// import Payment from '../components/purchase/Payment';
// import Bill_Checked_18Step from '../components/purchase/Bill_Checked_18Step';

// import ContractorPurchseForm from '../components/ContractorPurchase/ContractorPurchseForm';
// import OutStanding from '../components/purchase/OutStanding';

// ///// labour 
// import Approvel1 from '../components/Labour/Approvel1';
// import LabourManagment from '../components/Labour/LabourManagment';
// import Approvel2 from '../components/Labour/Approvel2';
// import PaidAmount from '../components/Labour/PaidAmount';

// const Dashboard = () => {
//   const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
//   const [isPurchaseDropdownOpen, setIsPurchaseDropdownOpen] = useState(false);
//   const [isLabourDropdownOpen, setIsLabourDropdownOpen] = useState(false);
//   const [isTopDropdownOpen, setIsTopDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [userType, setUserType] = useState(null);
//   const [selectedPage, setSelectedPage] = useState('no-access');
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Purchase Pages
//   const allPurchasePages = [
//     { id: 'requirement-received', name: 'Requirement Received', icon: FileText, component: RequirementReceived, path: '/dashboard/requirement-received', allowedUserTypes: ['admin', 'Site Engineer'] },
//     { id: 'approve-required', name: 'Approve Required', icon: Package, component: ApproveRequired, path: '/dashboard/approve-required', allowedUserTypes: ['admin', 'Ravindra Singh'] },
//     { id: 'indent-to-get-quotation', name: 'Indent (To Get Quotation)', icon: Truck, component: IndentToGetQuotation, path: '/dashboard/indent-to-get-quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'Take_Quotation', name: 'Take Quotation', icon: Truck, component: Take_Quotation, path: '/dashboard/Take_Quotation', allowedUserTypes: ['admin', 'Anjali Malviya','Neha Masani'] },
//     { id: 'Approval_Quotation', name: 'Approval Quotation', icon: Truck, component: Approval_Quotation, path: '/dashboard/Approval_Quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'PO', name: 'PO', icon: Truck, component: PO, path: '/dashboard/PO', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'Vendor_FollowUp_Material', name: 'Vendor Follow Up Material', icon: Truck, component: Vendor_FollowUp_Material, path: '/dashboard/Vendor_FollowUp_Material', allowedUserTypes: ['admin', 'Neha Masani'] },
//     { id: 'Material_Received', name: 'Material Received', icon: Truck, component: Material_Received, path: '/dashboard/Material_Received', allowedUserTypes: ['admin', 'Material Received', 'Neha Masani'] },
//     { id: 'Final_Material_Received', name: 'Final Material Received', icon: Truck, component: Final_Material_Received, path: '/dashboard/Final_Material_Received', allowedUserTypes: ['admin', 'Final Material Received'] },
//     { id: 'MRN', name: 'MRN', icon: Truck, component: MRN, path: '/dashboard/MRN', allowedUserTypes: ['admin', 'Varsha Kahar'] },
//     { id: 'Vendor_followup_billing', name: 'Vendor_followup_billing', icon: Truck, component: Vendor_followup_billing, path: '/dashboard/Vendor_followup_billing', allowedUserTypes: ['admin', 'Neha Masani'] },
//     { id: 'Bill_Processing', name: 'Bill_Processing', icon: Truck, component: Bill_Processing, path: '/dashboard/Bill_Processing', allowedUserTypes: ['admin', 'Varsha Kahar'] },
//     { id: 'BillCheckedData', name: 'BillCheckedData', icon: Truck, component: BillCheckedData, path: '/dashboard/BillCheckedData', allowedUserTypes: ['admin', 'Abhishek Sharma'] },
//     { id: 'BillTallyData', name: 'BillTallyData', icon: Truck, component: BillTallyData, path: '/dashboard/BillTallyData', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'Payment', name: 'Payment', icon: Truck, component: Payment, path: '/dashboard/Payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//     { id: 'Bill_Checked_18Step', name: 'Bill_Checked_18Step', icon: Truck, component: Bill_Checked_18Step, path: '/dashboard/Bill_Checked_18Step', allowedUserTypes: ['admin', 'Ravi Rajak'] },
//     { id: 'contractor-purchase-form', name: 'Contractor Purchase Form', icon: FileText, component: ContractorPurchseForm, path: '/dashboard/contractor-purchase-form', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
//     { id: 'outstanding', name: 'Outstanding Form', icon: DollarSign, component: OutStanding, path: '/dashboard/outstanding', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
//   ];

//   // Labour Pages
//   const allLabourPages = [
//     { id: 'Approvel1', name: 'Labour Approval ', icon: FileText, component: Approvel1, path: '/dashboard/Approvel1', allowedUserTypes: ['admin',  'Ravindra Singh'] },
//     { id: 'Labourmanagement', name: 'Labour Management', icon: FileText, component: LabourManagment, path: '/dashboard/Labourmanagement', allowedUserTypes: ['admin', 'Labour Managment'] },
//     { id: 'Deployed', name:  ' Labour Deployed', icon: FileText, component: Approvel2, path: '/dashboard/Approvel2', allowedUserTypes: ['admin', 'Ashok Pandey'] },
//     { id: 'PaidAmount', name: 'Labour Payment', icon: FileText, component: PaidAmount, path: '/dashboard/PaidAmount', allowedUserTypes: ['admin', 'Govind Ram Nagar','Varsha Kahar'] },
//   ];

//   const getPurchasePages = () => {
//     if (!userType) return [];
//     return allPurchasePages.filter(page => page.allowedUserTypes.includes(userType));
//   };

//   const getLabourPages = () => {
//     if (!userType) return [];
//     return allLabourPages.filter(page => page.allowedUserTypes.includes(userType));
//   };

//   const getAllowedPages = () => {
//     const purchasePages = allPurchasePages.filter(page => page.allowedUserTypes.includes(userType));
//     const labourPages = allLabourPages.filter(page => page.allowedUserTypes.includes(userType));
//     return [...purchasePages, ...labourPages];
//   };

//   const menuItems = [
//     { id: 'purchase-fms', name: 'Purchase FMS', icon: ShoppingCart, path: null, pages: getPurchasePages(), dropdownState: 'purchase' },
//     { id: 'labour', name: 'Labour', icon: Users, path: null, pages: getLabourPages(), dropdownState: 'labour' },
//     { id: 'Sheet-Link', name: 'Sheet Link', icon: FileText, url: 'https://docs.google.com/spreadsheets/d/18bmeQLqAOqleKS9628izEnirrRwOqkC0G_pEYGOsO-Y/edit?gid=0#gid=0', pages: [] },
//   ];

//   const pageContent = {
//     'contractor-purchase-form': { title: 'Contractor Purchase Form', content: 'Create and manage contractor purchase requests and documentation.' },
//     'outstanding': { title: 'Outstanding Form', content: 'View and manage outstanding payments, vendor dues, follow-ups and balances.' },
//     'requirement-received': { title: 'Requirement Form', content: 'View and manage received procurement requirements.' },
//     'approve-required': { title: 'Approve Required', content: 'Review and approve required requests.' },
//     'indent-to-get-quotation': { title: 'Indent (To Get Quotation)', content: 'Manage indents to request quotations.' },
//     'Take_Quotation': { title: 'Take Quotation', content: 'Create and manage invoices, automated billing cycles, and invoice templates.' },
//     'Approval_Quotation': { title: 'Approval Quotation', content: 'Monitor payment status, overdue accounts, and payment reconciliation.' },
//     'PO': { title: 'PO', content: 'Customer account management, billing history, and payment collection.' },
//     'Vendor_FollowUp_Material': { title: 'Vendor Follow Up Material', content: 'Financial analytics, revenue reports, and accounting summaries.' },
//     'Material_Received': { title: 'Material Received', content: 'Financial analytics, revenue reports, and accounting summaries.' },
//     'Final_Material_Received': { title: 'Final Material Received', content: 'Financial analytics, revenue reports, and accounting summaries.' },
//     'MRN': { title: 'MRN', content: 'MRN, revenue reports, and accounting summaries.' },
//     'Vendor_followup_billing': { title: 'Vendor_followup_billing', content: 'Vendor follow up billing management.' },
//     'Bill_Processing': { title: 'Bill_Processing', content: 'Bill processing management.' },
//     'BillCheckedData': { title: 'BillCheckedData', content: 'Bill checked data management.' },
//     'BillTallyData': { title: 'BillTallyData', content: 'Bill tally data management.' },
//     'Payment': { title: 'Payment', content: 'Payment management.' },
//     'Bill_Checked_18Step': { title: 'Bill_Checked_18Step', content: 'Bill checked 18 step management.' },
//     'Approvel1': { title: 'Labour Approval 1', content: 'First level approval for labour management.' },
//     'Labourmanagement': { title: 'Labour Management ', content: 'Second level approval for labour management.' },
//     'Deployed': { title: 'Labour Deployed', content: 'Third level approval for labour management.' },
//     'PaidAmount': { title: 'PaidAmount', content: 'Fourth level approval for labour management.' },
//     'no-access': { title: 'No Access', content: 'You do not have permission to access any pages.' },
//   };

//   useEffect(() => {
//     const storedUserType = sessionStorage.getItem('userType');
//     if (storedUserType) {
//       setUserType(storedUserType);
//       const allowedPages = getAllowedPages();
//       if (allowedPages.length > 0) {
//         const defaultPage = allowedPages[0].id;
//         setSelectedPage(defaultPage);
//         if (!allowedPages.some(page => location.pathname === page.path)) {
//           navigate(allowedPages[0].path);
//         }
//       }
//     } else {
//       setSelectedPage('no-access');
//       navigate('/');
//     }
//   }, [navigate, location.pathname]);

//   useEffect(() => {
//     const allowedPages = getAllowedPages();
//     const currentPage = allowedPages.find(page => location.pathname === page.path);
//     if (currentPage) {
//       setSelectedPage(currentPage.id);
//     } else if (allowedPages.length === 0 && userType) {
//       setSelectedPage('no-access');
//     }
//   }, [location.pathname, userType]);

//   const handleMenuClick = (menu) => {
//     if (menu.url) {
//       window.open(menu.url, '_blank', 'noopener,noreferrer');
//     } else if (menu.pages && menu.pages.length > 0) {
//       if (menu.dropdownState === 'purchase') {
//         setIsPurchaseDropdownOpen(!isPurchaseDropdownOpen);
//         setIsLabourDropdownOpen(false);
//       } else if (menu.dropdownState === 'labour') {
//         setIsLabourDropdownOpen(!isLabourDropdownOpen);
//         setIsPurchaseDropdownOpen(false);
//       }
//       setIsTopDropdownOpen(false);
//     } else if (menu.id) {
//       selectPage(menu.id);
//     }
//   };

//   const isDropdownOpen = (menu) => {
//     if (menu.dropdownState === 'purchase') return isPurchaseDropdownOpen;
//     if (menu.dropdownState === 'labour') return isLabourDropdownOpen;
//     return false;
//   };

//   const selectPage = (pageId) => {
//     setSelectedPage(pageId);
//     setIsPurchaseDropdownOpen(false);
//     setIsLabourDropdownOpen(false);
//     setIsTopDropdownOpen(false);
//     setIsMobileMenuOpen(false);

//     let targetPage = null;
//     for (const menu of menuItems) {
//       if (menu.id === pageId) {
//         targetPage = menu;
//         break;
//       }
//       if (menu.pages) {
//         targetPage = menu.pages.find(p => p.id === pageId);
//         if (targetPage) break;
//       }
//     }
//     if (targetPage?.path) {
//       navigate(targetPage.path);
//     }
//   };

//   const handleLogout = () => {
//     sessionStorage.removeItem('token');
//     sessionStorage.removeItem('userType');
//     setUserType(null);
//     setSelectedPage('no-access');
//     navigate('/');
//   };

//   const getCurrentComponent = () => {
//     for (const menu of menuItems) {
//       if (menu.id === selectedPage) {
//         return menu.component || null;
//       }
//       if (menu.pages) {
//         const page = menu.pages.find(p => p.id === selectedPage);
//         if (page) return page.component;
//       }
//     }
//     return null;
//   };

//   const CurrentComponent = getCurrentComponent();

//   const isPageAllowed = () => {
//     return menuItems.some(menu => {
//       if (menu.id === selectedPage) return true;
//       if (menu.pages) return menu.pages.some(p => p.id === selectedPage);
//       return false;
//     });
//   };

//   const getActiveMenuPages = () => {
//     for (const menu of menuItems) {
//       if (menu.pages && menu.pages.some(p => p.id === selectedPage)) {
//         return menu.pages;
//       }
//     }
//     return getPurchasePages();
//   };

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
//       {/* Sidebar */}
//       <div
//         className={`${
//           isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
//         } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 bg-gradient-to-b from-indigo-900 to-indigo-800 shadow-2xl transform transition-all duration-300 ease-in-out ${
//           isSidebarExpanded ? 'lg:w-64' : 'lg:w-20'
//         }`}
//         onMouseEnter={() => setIsSidebarExpanded(true)}
//         onMouseLeave={() => setIsSidebarExpanded(false)}
//       >
//         <div className="flex flex-col h-full">
//           <div className={`flex-shrink-0 flex items-center p-6 border-b border-indigo-700 transition-all duration-300 ${isSidebarExpanded ? 'justify-between' : 'lg:justify-center'}`}>
//             <div className="flex items-center space-x-3">
//               {/* <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center overflow-hidden">
//                 <img src="/rcc-logo.png" alt="RCC logo" className="w-10 h-10 object-contain" />
//               </div> */}
//               <h1 className={`text-xl font-bold text-white transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
//                Office
//               </h1>
//             </div>
//             <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-white/10">
//               <X className="w-6 h-6 text-white" />
//             </button>
//           </div>

//           <nav className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
//             <ul className="space-y-2">
//               {menuItems.map((menu) => (
//                 <li key={menu.id} className="relative">
//                   <button
//                     onClick={() => handleMenuClick(menu)}
//                     className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative text-white/90 hover:bg-white/10 hover:text-white ${
//                       selectedPage === menu.id || (menu.pages && menu.pages.some(p => p.id === selectedPage))
//                         ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
//                         : ''
//                     } ${!isSidebarExpanded ? 'lg:justify-center' : ''}`}
//                     title={!isSidebarExpanded ? menu.name : ''}
//                   >
//                     <menu.icon className="w-5 h-5 flex-shrink-0" />
//                     <span className={`font-medium transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
//                       {menu.name}
//                     </span>
//                     {menu.pages && menu.pages.length > 0 && isSidebarExpanded && (
//                       <ChevronDown className={`w-4 h-4 ml-auto transition-transform duration-200 ${isDropdownOpen(menu) ? 'rotate-180' : ''}`} />
//                     )}
//                   </button>

//                   {isSidebarExpanded && menu.pages && menu.pages.length > 0 && isDropdownOpen(menu) && (
//                     <ul className="ml-6 mt-2 space-y-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-md max-h-60 overflow-y-auto">
//                       {menu.pages.map((page) => (
//                         <li key={page.id}>
//                           <button
//                             onClick={() => selectPage(page.id)}
//                             className={`w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-lg transition-all duration-200 text-white/80 hover:bg-white/10 ${
//                               selectedPage === page.id ? 'bg-cyan-500/30 text-cyan-200' : ''
//                             }`}
//                           >
//                             <page.icon className="w-4 h-4 flex-shrink-0" />
//                             <span className="truncate">{page.name}</span>
//                           </button>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           <div className="flex-shrink-0 p-4 border-t border-indigo-700 bg-indigo-900/50">
//             <div className={`flex items-center mb-4 transition-all duration-300 ${isSidebarExpanded ? 'space-x-3' : 'lg:justify-center lg:space-x-0'}`}>
//               <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
//                 <User className="w-5 h-5 text-white" />
//               </div>
//               <div className={`transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
//                 <p className="font-semibold text-white">{userType || 'Guest'}</p>
//                 <p className="text-sm text-indigo-200">{userType === 'admin' ? 'Admin' : 'User'}</p>
//               </div>
//             </div>
//             <button onClick={handleLogout} className={`w-full flex items-center px-4 py-3 rounded-xl text-pink-300 hover:bg-pink-500/20 transition-all duration-200 group relative ${isSidebarExpanded ? 'space-x-3' : 'lg:justify-center lg:space-x-0'}`}>
//               <LogOut className="w-5 h-5 flex-shrink-0" />
//               <span className={`font-medium transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>Logout</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content Area - No Header */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Mobile Menu Button - Only visible on mobile */}
//         <div className="lg:hidden p-4 bg-white/80 backdrop-blur-sm border-b border-indigo-100">
//           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 rounded-lg hover:bg-indigo-50">
//             <Menu className="w-6 h-6 text-indigo-700" />
//           </button>
//         </div>

//         <main className="flex-1 overflow-auto p-4 lg:p-6">
//           <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 lg:p-6 shadow-lg border border-indigo-100 h-full">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 pb-4 border-b border-indigo-100">
//               <div>
//                 <h3 className="text-xl lg:text-2xl font-bold text-indigo-900">
//                   {pageContent[selectedPage]?.title || 'Page Not Found'}
//                 </h3>
//                 <div className="mt-2 h-1 w-20 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full"></div>
//               </div>

//               {getActiveMenuPages().length > 0 && isPageAllowed() && (
//                 <div className="relative">
//                   <button
//                     onClick={() => {
//                       setIsTopDropdownOpen(!isTopDropdownOpen);
//                       setIsPurchaseDropdownOpen(false);
//                       setIsLabourDropdownOpen(false);
//                     }}
//                     className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-md font-medium text-sm"
//                   >
//                     Select Page
//                     <ChevronDown className={`w-4 h-4 transition-transform ${isTopDropdownOpen ? 'rotate-180' : ''}`} />
//                   </button>

//                   {isTopDropdownOpen && (
//                     <div className="absolute right-0 mt-2 w-64 bg-white border border-indigo-200 rounded-xl shadow-2xl z-10 max-h-96 overflow-y-auto">
//                       {getActiveMenuPages().map((page) => (
//                         <button
//                           key={page.id}
//                           onClick={() => selectPage(page.id)}
//                           className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-all ${
//                             selectedPage === page.id
//                               ? 'bg-gradient-to-r from-pink-100 to-indigo-100 text-indigo-700 font-medium'
//                               : 'text-gray-700 hover:bg-gray-50'
//                           }`}
//                         >
//                           <page.icon className="w-4 h-4" />
//                           <span>{page.name}</span>
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>

//             <div className="h-[calc(100%-80px)] overflow-auto">
//               {CurrentComponent ? (
//                 <CurrentComponent selectedPage={selectedPage} />
//               ) : (
//                 <div className="flex items-center justify-center h-64 bg-gradient-to-br from-pink-50 to-indigo-50 rounded-xl border-2 border-dashed border-indigo-200">
//                   <div className="text-center">
//                     <Package className="mx-auto h-12 w-12 text-indigo-400 mb-4" />
//                     <p className="text-indigo-700 text-lg font-medium">
//                       {selectedPage.startsWith('labour-') && !getCurrentComponent() 
//                         ? 'Component coming soon...' 
//                         : 'You do not have access to this page.'}
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </main>
//       </div>

//       {isMobileMenuOpen && (
//         <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;





import React, { useState, useEffect } from 'react';
import { User, FileText, ShoppingCart, DollarSign, Package, Truck, ChevronDown, LogOut, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

import RequirementReceived from '../components/purchase/RequirementReceived';
import ApproveRequired from '../components/purchase/ApproveRequired';
import IndentToGetQuotation from '../components/purchase/IndentToGetQuotation';
import Take_Quotation from '../components/purchase/Take_Quotation';
import Approval_Quotation from '../components/purchase/Approval_Quotation';
import PO from '../components/purchase/PO';
import Vendor_FollowUp_Material from '../components/purchase/Vendor_FollowUp_Material';
import Material_Received from '../components/purchase/Material_Received';
import Final_Material_Received from '../components/purchase/Final_Material_Received';
import MRN from '../components/purchase/MRN';
import BillCheckedData from '../components/purchase/BillCheckedData';
import Vendor_followup_billing from '../components/purchase/Vendor_followup_billing';
import Bill_Processing from '../components/purchase/Bill_Processing';
import BillTallyData from '../components/purchase/BillTallyData';
import Payment from '../components/purchase/Payment';
import Bill_Checked_18Step from '../components/purchase/Bill_Checked_18Step';

import ContractorPurchseForm from '../components/ContractorPurchase/ContractorPurchseForm';
import OutStanding from '../components/purchase/OutStanding';

const Dashboard = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isPurchaseDropdownOpen, setIsPurchaseDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userType, setUserType] = useState(null);
  const [selectedPage, setSelectedPage] = useState('no-access');
  const navigate = useNavigate();
  const location = useLocation();

  // Purchase Pages
  const allPurchasePages = [
    { id: 'requirement-received', name: 'Requirement Received', icon: FileText, component: RequirementReceived, path: '/dashboard/requirement-received', allowedUserTypes: ['admin', 'Site Engineer'] },
    { id: 'approve-required', name: 'Approve Required', icon: Package, component: ApproveRequired, path: '/dashboard/approve-required', allowedUserTypes: ['admin', 'Ravindra Singh'] },
    { id: 'indent-to-get-quotation', name: 'Indent (To Get Quotation)', icon: Truck, component: IndentToGetQuotation, path: '/dashboard/indent-to-get-quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'Take_Quotation', name: 'Take Quotation', icon: Truck, component: Take_Quotation, path: '/dashboard/Take_Quotation', allowedUserTypes: ['admin', 'Anjali Malviya', 'Neha Masani'] },
    { id: 'Approval_Quotation', name: 'Approval Quotation', icon: Truck, component: Approval_Quotation, path: '/dashboard/Approval_Quotation', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'PO', name: 'PO', icon: Truck, component: PO, path: '/dashboard/PO', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'Vendor_FollowUp_Material', name: 'Vendor Follow Up Material', icon: Truck, component: Vendor_FollowUp_Material, path: '/dashboard/Vendor_FollowUp_Material', allowedUserTypes: ['admin', 'Neha Masani'] },
    { id: 'Material_Received', name: 'Material Received', icon: Truck, component: Material_Received, path: '/dashboard/Material_Received', allowedUserTypes: ['admin', 'Material Received', 'Neha Masani'] },
    { id: 'Final_Material_Received', name: 'Final Material Received', icon: Truck, component: Final_Material_Received, path: '/dashboard/Final_Material_Received', allowedUserTypes: ['admin', 'Final Material Received'] },
    { id: 'MRN', name: 'MRN', icon: Truck, component: MRN, path: '/dashboard/MRN', allowedUserTypes: ['admin', 'Varsha Kahar'] },
    { id: 'Vendor_followup_billing', name: 'Vendor_followup_billing', icon: Truck, component: Vendor_followup_billing, path: '/dashboard/Vendor_followup_billing', allowedUserTypes: ['admin', 'Neha Masani'] },
    { id: 'Bill_Processing', name: 'Bill_Processing', icon: Truck, component: Bill_Processing, path: '/dashboard/Bill_Processing', allowedUserTypes: ['admin', 'Varsha Kahar'] },
    { id: 'BillCheckedData', name: 'BillCheckedData', icon: Truck, component: BillCheckedData, path: '/dashboard/BillCheckedData', allowedUserTypes: ['admin', 'Abhishek Sharma'] },
    { id: 'BillTallyData', name: 'BillTallyData', icon: Truck, component: BillTallyData, path: '/dashboard/BillTallyData', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
    { id: 'Payment', name: 'Payment', icon: Truck, component: Payment, path: '/dashboard/Payment', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
    { id: 'Bill_Checked_18Step', name: 'Bill_Checked_18Step', icon: Truck, component: Bill_Checked_18Step, path: '/dashboard/Bill_Checked_18Step', allowedUserTypes: ['admin', 'Ravi Rajak'] },
    { id: 'contractor-purchase-form', name: 'Contractor Purchase Form', icon: FileText, component: ContractorPurchseForm, path: '/dashboard/contractor-purchase-form', allowedUserTypes: ['admin', 'Site Engineer', 'Material Received'] },
    { id: 'outstanding', name: 'Outstanding Form', icon: DollarSign, component: OutStanding, path: '/dashboard/outstanding', allowedUserTypes: ['admin', 'Govind Ram Nagar'] },
  ];

  const getPurchasePages = () => {
    if (!userType) return [];
    return allPurchasePages.filter(page => page.allowedUserTypes.includes(userType));
  };

  const menuItems = [
    { id: 'purchase-fms', name: 'Purchase FMS', icon: ShoppingCart, path: null, pages: getPurchasePages(), dropdownState: 'purchase' },
  ];

  const pageContent = {
    'contractor-purchase-form': { title: 'Contractor Purchase Form', content: 'Create and manage contractor purchase requests and documentation.' },
    'outstanding': { title: 'Outstanding Form', content: 'View and manage outstanding payments, vendor dues, follow-ups and balances.' },
    'requirement-received': { title: 'Requirement Form', content: 'View and manage received procurement requirements.' },
    'approve-required': { title: 'Approve Required', content: 'Review and approve required requests.' },
    'indent-to-get-quotation': { title: 'Indent (To Get Quotation)', content: 'Manage indents to request quotations.' },
    'Take_Quotation': { title: 'Take Quotation', content: 'Create and manage quotations.' },
    'Approval_Quotation': { title: 'Approval Quotation', content: 'Approval of quotations.' },
    'PO': { title: 'PO', content: 'Purchase Order management.' },
    'Vendor_FollowUp_Material': { title: 'Vendor Follow Up Material', content: 'Follow up on material delivery.' },
    'Material_Received': { title: 'Material Received', content: 'Record received materials.' },
    'Final_Material_Received': { title: 'Final Material Received', content: 'Final confirmation of materials.' },
    'MRN': { title: 'MRN', content: 'Material Receipt Note.' },
    'Vendor_followup_billing': { title: 'Vendor_followup_billing', content: 'Vendor billing follow-up.' },
    'Bill_Processing': { title: 'Bill_Processing', content: 'Bill processing.' },
    'BillCheckedData': { title: 'BillCheckedData', content: 'Bill checked data.' },
    'BillTallyData': { title: 'BillTallyData', content: 'Bill tally data.' },
    'Payment': { title: 'Payment', content: 'Payment processing.' },
    'Bill_Checked_18Step': { title: 'Bill_Checked_18Step', content: '18-step bill checking.' },
    'no-access': { title: 'No Access', content: 'You do not have permission to access any pages.' },
  };

  useEffect(() => {
    const storedUserType = sessionStorage.getItem('userType');
    if (storedUserType) {
      setUserType(storedUserType);
      const allowedPages = getPurchasePages();
      if (allowedPages.length > 0) {
        const defaultPage = allowedPages[0].id;
        setSelectedPage(defaultPage);
        if (!allowedPages.some(page => location.pathname === page.path)) {
          navigate(allowedPages[0].path);
        }
      }
    } else {
      setSelectedPage('no-access');
      navigate('/');
    }
  }, [navigate, location.pathname]);

  useEffect(() => {
    const allowedPages = getPurchasePages();
    const currentPage = allowedPages.find(page => location.pathname === page.path);
    if (currentPage) {
      setSelectedPage(currentPage.id);
    } else if (allowedPages.length === 0 && userType) {
      setSelectedPage('no-access');
    }
  }, [location.pathname, userType]);

  const handleMenuClick = (menu) => {
    if (menu.pages && menu.pages.length > 0) {
      setIsPurchaseDropdownOpen(!isPurchaseDropdownOpen);
      setIsMobileMenuOpen(false);
    }
  };

  const selectPage = (pageId, e) => {
    if (e) {
      e.stopPropagation();           // ← Prevents re-opening the dropdown
    }

    setSelectedPage(pageId);
    setIsPurchaseDropdownOpen(false);
    setIsMobileMenuOpen(false);

    let targetPage = null;
    for (const menu of menuItems) {
      if (menu.pages) {
        targetPage = menu.pages.find(p => p.id === pageId);
        if (targetPage) break;
      }
    }
    if (targetPage?.path) {
      navigate(targetPage.path);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('userType');
    setUserType(null);
    setSelectedPage('no-access');
    navigate('/');
  };

  const getCurrentComponent = () => {
    for (const menu of menuItems) {
      if (menu.pages) {
        const page = menu.pages.find(p => p.id === selectedPage);
        if (page) return page.component;
      }
    }
    return null;
  };

  const CurrentComponent = getCurrentComponent();

  const getActiveMenuPages = () => getPurchasePages();

  return (
    <div className="flex h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Sidebar */}
      <div
        className={`${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 bg-gradient-to-b from-indigo-900 to-indigo-800 shadow-2xl transform transition-all duration-300 ease-in-out ${
          isSidebarExpanded ? 'lg:w-64' : 'lg:w-20'
        }`}
        onMouseEnter={() => setIsSidebarExpanded(true)}
        onMouseLeave={() => setIsSidebarExpanded(false)}
      >
        <div className="flex flex-col h-full">
          <div className={`flex-shrink-0 flex items-center p-6 border-b border-indigo-700 transition-all duration-300 ${isSidebarExpanded ? 'justify-between' : 'lg:justify-center'}`}>
            <div className="flex items-center space-x-3">
              <h1 className={`text-xl font-bold text-white transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
                Office
              </h1>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-white/10">
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
            <ul className="space-y-2">
              {menuItems.map((menu) => (
                <li key={menu.id} className="relative">
                  <button
                    onClick={() => handleMenuClick(menu)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative text-white/90 hover:bg-white/10 hover:text-white ${
                      selectedPage === menu.id || (menu.pages && menu.pages.some(p => p.id === selectedPage))
                        ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                        : ''
                    } ${!isSidebarExpanded ? 'lg:justify-center' : ''}`}
                    title={!isSidebarExpanded ? menu.name : ''}
                  >
                    <menu.icon className="w-5 h-5 flex-shrink-0" />
                    <span className={`font-medium transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
                      {menu.name}
                    </span>
                    {menu.pages && menu.pages.length > 0 && isSidebarExpanded && (
                      <ChevronDown className={`w-4 h-4 ml-auto transition-transform duration-200 ${isPurchaseDropdownOpen ? 'rotate-180' : ''}`} />
                    )}
                  </button>

                  {isSidebarExpanded && menu.pages && menu.pages.length > 0 && isPurchaseDropdownOpen && (
                    <ul className="ml-6 mt-2 space-y-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-md max-h-60 overflow-y-auto">
                      {menu.pages.map((page) => (
                        <li key={page.id}>
                          <button
                            onClick={(e) => selectPage(page.id, e)}
                            className={`w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-lg transition-all duration-200 text-white/80 hover:bg-white/10 ${
                              selectedPage === page.id ? 'bg-cyan-500/30 text-cyan-200' : ''
                            }`}
                          >
                            <page.icon className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">{page.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex-shrink-0 p-4 border-t border-indigo-700 bg-indigo-900/50">
            <div className={`flex items-center mb-4 transition-all duration-300 ${isSidebarExpanded ? 'space-x-3' : 'lg:justify-center lg:space-x-0'}`}>
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className={`transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
                <p className="font-semibold text-white">{userType || 'Guest'}</p>
                <p className="text-sm text-indigo-200">{userType === 'admin' ? 'Admin' : 'User'}</p>
              </div>
            </div>
            <button onClick={handleLogout} className={`w-full flex items-center px-4 py-3 rounded-xl text-pink-300 hover:bg-pink-500/20 transition-all duration-200 group relative ${isSidebarExpanded ? 'space-x-3' : 'lg:justify-center lg:space-x-0'}`}>
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span className={`font-medium transition-all duration-300 whitespace-nowrap ${isSidebarExpanded ? 'lg:opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="lg:hidden p-4 bg-white/80 backdrop-blur-sm border-b border-indigo-100">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 rounded-lg hover:bg-indigo-50">
            <Menu className="w-6 h-6 text-indigo-700" />
          </button>
        </div>

        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 lg:p-6 shadow-lg border border-indigo-100 h-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 pb-4 border-b border-indigo-100">
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-indigo-900">
                  {pageContent[selectedPage]?.title || 'Page Not Found'}
                </h3>
                <div className="mt-2 h-1 w-20 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full"></div>
              </div>

              {getActiveMenuPages().length > 0 && (
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // safety
                      setIsPurchaseDropdownOpen(!isPurchaseDropdownOpen);
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-md font-medium text-sm"
                  >
                    Select Page
                    <ChevronDown className={`w-4 h-4 transition-transform ${isPurchaseDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isPurchaseDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border border-indigo-200 rounded-xl shadow-2xl z-10 max-h-96 overflow-y-auto">
                      {getActiveMenuPages().map((page) => (
                        <button
                          key={page.id}
                          onClick={(e) => selectPage(page.id, e)}
                          className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-all ${
                            selectedPage === page.id
                              ? 'bg-gradient-to-r from-pink-100 to-indigo-100 text-indigo-700 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <page.icon className="w-4 h-4" />
                          <span>{page.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="h-[calc(100%-80px)] overflow-auto">
              {CurrentComponent ? (
                <CurrentComponent selectedPage={selectedPage} />
              ) : (
                <div className="flex items-center justify-center h-64 bg-gradient-to-br from-pink-50 to-indigo-50 rounded-xl border-2 border-dashed border-indigo-200">
                  <div className="text-center">
                    <Package className="mx-auto h-12 w-12 text-indigo-400 mb-4" />
                    <p className="text-indigo-700 text-lg font-medium">
                      You do not have access to this page.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}
    </div>
  );
};

export default Dashboard;