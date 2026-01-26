import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { useLocation } from 'react-router-dom';
import { Check, X, FileText, Clock, CheckCircle, Shield, Search } from 'lucide-react';
import { downloadWarrantyPDF, loadLogoAsBase64 } from '../../lib/pdf-generator';
import AdminLayout from '../../layouts/AdminLayout';
import ConfirmationModal from '../../components/admin/ConfirmationModal';

interface ConfirmationState {
  isOpen: boolean;
  warrantyId: string | null;
  warrantyName: string;
  action: 'APPROVED' | 'REJECTED' | null;
}

const AdminDashboard: React.FC = () => {
  const { session } = useAuth();
  const location = useLocation();
  const [warranties, setWarranties] = useState<any[]>([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, total: 0, rejected: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationState>({
    isOpen: false,
    warrantyId: null,
    warrantyName: '',
    action: null,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data } = await supabase
      .from('warranties')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setWarranties(data);
      setStats({
        total: data.length,
        pending: data.filter(w => w.status === 'PENDING').length,
        approved: data.filter(w => w.status === 'APPROVED').length,
        rejected: data.filter(w => w.status === 'REJECTED').length,
      });
    }
  };

  const filteredWarranties = useMemo(() => {
    let filtered = warranties;

    // Filter by status based on route
    if (location.pathname === '/admin/warranties/pending') {
      filtered = filtered.filter(w => w.status === 'PENDING');
    } else if (location.pathname === '/admin/warranties/approved') {
      filtered = filtered.filter(w => w.status === 'APPROVED');
    } else if (location.pathname === '/admin/warranties/rejected') {
      filtered = filtered.filter(w => w.status === 'REJECTED');
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(w =>
        w.customer_name?.toLowerCase().includes(query) ||
        w.customer_email?.toLowerCase().includes(query) ||
        w.customer_phone?.toLowerCase().includes(query) ||
        w.vehicle_make?.toLowerCase().includes(query) ||
        w.vehicle_model?.toLowerCase().includes(query) ||
        w.vin_number?.toLowerCase().includes(query) ||
        w.warranty_type?.toLowerCase().includes(query) ||
        w.branch?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [warranties, location.pathname, searchQuery]);

  const openConfirmation = (warranty: any, action: 'APPROVED' | 'REJECTED') => {
    setConfirmation({
      isOpen: true,
      warrantyId: warranty.id,
      warrantyName: `${warranty.customer_name} - ${warranty.vehicle_make} ${warranty.vehicle_model}`,
      action,
    });
  };

  const closeConfirmation = () => {
    if (!isProcessing) {
      setConfirmation({
        isOpen: false,
        warrantyId: null,
        warrantyName: '',
        action: null,
      });
    }
  };

  const handleStatusUpdate = async () => {
    if (!confirmation.warrantyId || !confirmation.action) return;

    setIsProcessing(true);
    const { error } = await supabase
      .from('warranties')
      .update({ status: confirmation.action })
      .eq('id', confirmation.warrantyId);

    if (!error) {
      await supabase.from('audit_logs').insert({
        user_id: session?.user.id,
        action: confirmation.action === 'APPROVED' ? 'APPROVE' : 'REJECT',
        entity: 'WARRANTY',
        entity_id: confirmation.warrantyId,
      });
      await fetchData();
    }

    setIsProcessing(false);
    closeConfirmation();
  };

  const exportPDF = async (warranty: any) => {
    try {
      // Load logo as base64 (using new Pdflogo.jpeg)
      const logoBase64 = await loadLogoAsBase64('/Pdflogo.jpeg');
      // Generate and download PDF with logo
      await downloadWarrantyPDF(warranty, logoBase64);
    } catch (error) {
      console.error('Failed to export PDF:', error);
      // Fallback: generate PDF without logo
      await downloadWarrantyPDF(warranty);
    }
  };

  const showStats = ['/admin', '/admin/dashboard'].includes(location.pathname);

  const getPageInfo = () => {
    switch (location.pathname) {
      case '/admin/warranties/pending':
        return { title: 'Pending Warranties', description: 'Review and approve pending warranty applications' };
      case '/admin/warranties/approved':
        return { title: 'Approved Warranties', description: 'View all approved and active warranties' };
      case '/admin/warranties/rejected':
        return { title: 'Rejected Warranties', description: 'View all rejected warranty applications' };
      default:
        return { title: 'All Warranties', description: 'Manage and review warranty applications' };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Stats Cards */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pending Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-yellow-500/20 rounded-xl border border-yellow-500/30">
                    <Clock className="w-6 h-6 text-yellow-500" />
                  </div>
                  <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-xs font-bold">PENDING</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Pending Requests</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.pending}</p>
              </div>
            </div>

            {/* Approved Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-green-500/20 rounded-xl border border-green-500/30">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-bold">ACTIVE</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Active Warranties</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.approved}</p>
              </div>
            </div>

            {/* Rejected Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-red-500/20 rounded-xl border border-red-500/30">
                    <X className="w-6 h-6 text-red-500" />
                  </div>
                  <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-bold">REJECTED</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Rejected Requests</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.rejected}</p>
              </div>
            </div>

            {/* Total Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-brand-gold/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-brand-gold/20 rounded-xl border border-brand-gold/30">
                    <Shield className="w-6 h-6 text-brand-gold" />
                  </div>
                  <span className="px-3 py-1 bg-brand-gold/20 text-brand-gold rounded-full text-xs font-bold">TOTAL</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Total Records</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.total}</p>
              </div>
            </div>
          </div>
        )}

        {/* Warranties Table */}
        <div className="bg-black/40 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-brand-bronze/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-cinzel font-bold text-white flex items-center gap-3">
                  <Shield className="w-6 h-6 text-brand-gold" />
                  {pageInfo.title}
                </h2>
                <p className="text-gray-400 text-sm mt-1">{pageInfo.description}</p>
              </div>

              {/* Search Input */}
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brand-gold/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, email, phone, vehicle, VIN/Car Number, branch..."
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-900/50 border border-brand-bronze/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/20 transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-brand-gold/10 border-b border-brand-bronze/20">
                <tr>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Date</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Customer</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Vehicle</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">VIN/Car Number</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Branch</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Status</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {filteredWarranties.map((w) => (
                  <tr key={w.id} className="hover:bg-brand-gold/5 transition-all duration-200">
                    <td className="p-4 text-gray-400 text-sm">{new Date(w.created_at).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="font-semibold text-white">{w.customer_name}</div>
                      <div className="text-xs text-gray-500">{w.customer_phone}</div>
                    </td>
                    <td className="p-4 text-white font-medium">{w.vehicle_make} {w.vehicle_model}</td>
                    <td className="p-4">
                      <span className="font-mono text-sm text-brand-gold bg-brand-gold/10 px-2 py-1 rounded border border-brand-gold/20">
                        {w.vin_number}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-white bg-brand-bronze/20 px-2 py-1 rounded border border-brand-bronze/30">
                        {w.branch || '-'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                        w.status === 'APPROVED' ? 'bg-green-500/20 text-green-500 border border-green-500/30' :
                        w.status === 'REJECTED' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                        'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                      }`}>
                        {w.status === 'APPROVED' && <CheckCircle className="w-3 h-3" />}
                        {w.status === 'REJECTED' && <X className="w-3 h-3" />}
                        {w.status === 'PENDING' && <Clock className="w-3 h-3" />}
                        {w.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => exportPDF(w)}
                          className="p-2 hover:bg-brand-gold/20 text-brand-gold rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-brand-gold/30"
                          title="Export PDF"
                        >
                          <FileText className="w-5 h-5"/>
                        </button>
                        {w.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => openConfirmation(w, 'APPROVED')}
                              className="p-2 hover:bg-green-500/20 text-green-500 rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-green-500/30"
                              title="Approve"
                            >
                              <Check className="w-5 h-5"/>
                            </button>
                            <button
                              onClick={() => openConfirmation(w, 'REJECTED')}
                              className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-red-500/30"
                              title="Reject"
                            >
                              <X className="w-5 h-5"/>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredWarranties.length === 0 && (
            <div className="p-12 text-center">
              <Shield className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No warranties found</p>
              <p className="text-gray-500 text-sm mt-2">Warranty applications will appear here</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={confirmation.isOpen}
        onClose={closeConfirmation}
        onConfirm={handleStatusUpdate}
        title={confirmation.action === 'APPROVED' ? 'Approve Warranty' : 'Reject Warranty'}
        message={
          confirmation.action === 'APPROVED'
            ? `Are you sure you want to approve this warranty for ${confirmation.warrantyName}? This will activate the warranty and notify the customer.`
            : `Are you sure you want to reject this warranty for ${confirmation.warrantyName}? The customer will be notified of the rejection.`
        }
        confirmText={confirmation.action === 'APPROVED' ? 'Approve Warranty' : 'Reject Warranty'}
        type={confirmation.action === 'APPROVED' ? 'approve' : 'reject'}
        isLoading={isProcessing}
      />
    </AdminLayout>
  );
};

export default AdminDashboard;