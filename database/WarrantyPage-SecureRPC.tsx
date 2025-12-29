import React, { useState } from 'react';
import SEO from '../../components/SEO';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../lib/supabase';
import { ShieldCheckIcon, CheckIcon } from '../../components/icons';
import { Loader2, Search, AlertCircle } from 'lucide-react';
import DOMPurify from 'dompurify';

// --- Zod Schemas ---
const checkSchema = z.object({
  vin: z.string().min(1, "VIN is required").regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  phone: z.string().min(10, "Invalid phone number"),
});

const registerSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email"),
  customerPhone: z.string().min(10, "Invalid phone"),
  vehicleMake: z.string().min(2, "Make is required"),
  vehicleModel: z.string().min(1, "Model is required"),
  vehicleYear: z.number().min(1900).max(new Date().getFullYear() + 1),
  vinNumber: z.string().min(1, "VIN is required").regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  warrantyType: z.string().min(1, "Select warranty type"),
  installationDate: z.string().min(1, "Date is required"),
});

type CheckFormData = z.infer<typeof checkSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

const WarrantyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'check' | 'register'>('check');
  const [warrantyResult, setWarrantyResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register: regCheck, handleSubmit: handleCheck, formState: { errors: checkErrors } } = useForm<CheckFormData>({
    resolver: zodResolver(checkSchema)
  });

  const { register: regNew, handleSubmit: handleRegister, reset: resetRegister, formState: { errors: regErrors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  // --- Actions ---
  const onCheck = async (data: CheckFormData) => {
    setLoading(true);
    setWarrantyResult(null);
    setMessage(null);

    try {
      // ENHANCED SECURITY: Using RPC function instead of direct query
      // This enforces server-side VIN + phone matching
      const { data: result, error } = await supabase
        .rpc('check_warranty_status', {
          p_vin: data.vin,
          p_phone: data.phone
        });

      if (error) {
        console.error('RPC Error:', error);
        throw error;
      }

      const warranty = result?.[0] || null;

      if (!warranty) {
        setMessage({ type: 'error', text: 'No warranty found matching these details.' });
      } else {
        setWarrantyResult(warranty);
      }
    } catch (err: any) {
      console.error('Warranty check error:', err);
      setMessage({ type: 'error', text: 'An error occurred while fetching data.' });
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async (data: RegisterFormData) => {
    setLoading(true);
    setMessage(null);

    try {
      // Check for duplicate VIN
      const { data: existing } = await supabase
        .from('warranties')
        .select('id')
        .eq('vin_number', data.vinNumber.toUpperCase())
        .single();

      if (existing) {
        throw new Error('This VIN is already registered.');
      }

      // Calculate warranty years based on type
      const years = data.warrantyType.includes('5-Year') ? 5 :
                    data.warrantyType.includes('3-Year') ? 3 : 2;

      // Insert Warranty
      const { data: newWarranty, error } = await supabase.from('warranties').insert({
        customer_name: DOMPurify.sanitize(data.customerName),
        customer_email: DOMPurify.sanitize(data.customerEmail),
        customer_phone: DOMPurify.sanitize(data.customerPhone),
        vehicle_make: DOMPurify.sanitize(data.vehicleMake),
        vehicle_model: DOMPurify.sanitize(data.vehicleModel),
        vehicle_year: data.vehicleYear,
        vin_number: DOMPurify.sanitize(data.vinNumber.toUpperCase()),
        warranty_type: data.warrantyType,
        warranty_years: years,
        installation_date: new Date(data.installationDate).toISOString(),
        status: 'PENDING'
      }).select().single();

      if (error) throw error;

      // Log Audit (Public Action)
      // Since client-side can't get reliable IP without Edge Functions, we mark as 'public'
      await supabase.from('audit_logs').insert({
        action: 'CREATE',
        entity: 'WARRANTY',
        entity_id: newWarranty.id,
        details: {
          vin: data.vinNumber,
          customer: data.customerName,
          source: 'Public Portal'
        },
        ip_address: 'public'
      });

      setMessage({ type: 'success', text: 'Warranty registered successfully! Waiting for admin approval.' });
      resetRegister();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Warranty Center" description="Check or Register your Paint Protection Film warranty." />
      <div className="pt-24 min-h-screen bg-black pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">
              Warranty <span className="text-brand-gold">Center</span>
            </h1>
            <p className="text-gray-400">Manage your vehicle protection warranty</p>
          </div>

          <div className="bg-zinc-900/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl overflow-hidden">
            <div className="flex border-b border-brand-bronze/20">
              <button
                onClick={() => setActiveTab('check')}
                className={`flex-1 py-4 text-center font-bold transition-all ${activeTab === 'check' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Check Status
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-4 text-center font-bold transition-all ${activeTab === 'register' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Register New
              </button>
            </div>

            <div className="p-8">
              {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {message.type === 'success' ? <CheckIcon className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
                  {message.text}
                </div>
              )}

              {activeTab === 'check' ? (
                <form onSubmit={handleCheck(onCheck)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">VIN Number</label>
                      <input {...regCheck('vin')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white focus:border-brand-gold focus:outline-none" placeholder="Enter VIN Number" />
                      {checkErrors.vin && <p className="text-red-500 text-xs mt-1">{checkErrors.vin.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                      <input {...regCheck('phone')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white focus:border-brand-gold focus:outline-none" placeholder="Registered phone" />
                      {checkErrors.phone && <p className="text-red-500 text-xs mt-1">{checkErrors.phone.message}</p>}
                    </div>
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-brand-gold text-black font-bold py-3 rounded-lg hover:bg-brand-gold/80 transition-all flex justify-center items-center gap-2">
                    {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Search className="w-5 h-5"/> Check Status</>}
                  </button>

                  {warrantyResult && (
                    <div className="mt-8 p-6 bg-black/40 rounded-xl border border-brand-gold/30">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-xl font-bold text-white">{warrantyResult.vehicle_make} {warrantyResult.vehicle_model}</h3>
                          <p className="text-brand-gold font-mono">{warrantyResult.vin_number}</p>
                        </div>
                        <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                          warrantyResult.status === 'APPROVED' ? 'bg-green-500/20 text-green-500' :
                          warrantyResult.status === 'REJECTED' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {warrantyResult.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Customer</p>
                          <p className="text-white">{warrantyResult.customer_name}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Installed Date</p>
                          <p className="text-white">{new Date(warrantyResult.installation_date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Warranty Type</p>
                          <p className="text-white">{warrantyResult.warranty_type || 'Standard PPF'}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="text-white">{warrantyResult.warranty_years} Years</p>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              ) : (
                <form onSubmit={handleRegister(onRegister)} className="space-y-6">
                  {/* Registration Form Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                      <input {...regNew('customerName')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerName && <p className="text-red-500 text-xs mt-1">{regErrors.customerName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email</label>
                      <input {...regNew('customerEmail')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerEmail && <p className="text-red-500 text-xs mt-1">{regErrors.customerEmail.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone</label>
                      <input {...regNew('customerPhone')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerPhone && <p className="text-red-500 text-xs mt-1">{regErrors.customerPhone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Installation Date</label>
                      <input type="date" {...regNew('installationDate')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.installationDate && <p className="text-red-500 text-xs mt-1">{regErrors.installationDate.message}</p>}
                    </div>
                  </div>

                  <div className="border-t border-brand-bronze/20 pt-6">
                    <h3 className="text-brand-gold font-bold mb-4">Vehicle Details</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Make</label>
                        <input {...regNew('vehicleMake')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleMake && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleMake.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Model</label>
                        <input {...regNew('vehicleModel')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleModel && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleModel.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Year</label>
                        <input type="number" {...regNew('vehicleYear', { valueAsNumber: true })} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleYear && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleYear.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">VIN</label>
                        <input {...regNew('vinNumber')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vinNumber && <p className="text-red-500 text-xs mt-1">{regErrors.vinNumber.message}</p>}
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-400 mb-2">Warranty Product</label>
                        <select {...regNew('warrantyType')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white">
                          <option value="">Select Protection Package</option>
                          <option value="PPF - 3-Year Standard">PPF - 3-Year Standard</option>
                          <option value="PPF - 5-Year Premium">PPF - 5-Year Premium</option>
                          <option value="Ceramic - 3-Year">Ceramic - 3-Year</option>
                          <option value="Ceramic - 5-Year">Ceramic - 5-Year</option>
                        </select>
                        {regErrors.warrantyType && <p className="text-red-500 text-xs mt-1">{regErrors.warrantyType.message}</p>}
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="w-full bg-brand-gold text-black font-bold py-4 rounded-lg hover:bg-brand-gold/80 transition-all flex justify-center items-center gap-2 mt-6">
                    {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><ShieldCheckIcon className="w-5 h-5"/> Submit Registration</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WarrantyPage;
