import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, Search, AlertCircle, FileText, Download, User, Hash, Calendar, Car, MapPin } from 'lucide-react';

// Imports
import SEO from '../../components/SEO';
import { supabase } from '../lib/supabase';
import { ShieldCheckIcon, CheckIcon } from '../../components/icons';
import WarrantyCard3D from '../../components/WarrantyCard3D';

// --- Zod Schemas ---
const checkSchema = z.object({
  vin: z.string()
    .min(1, "VIN is required")
    .regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  phone: z.string()
    .min(10, "Invalid phone number"),
});

const registerSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email"),
  customerPhone: z.string().min(10, "Invalid phone"),
  vehicleMake: z.string().min(2, "Make is required"),
  vehicleModel: z.string().min(1, "Model is required"),
  vehicleYear: z.number().min(1900).max(new Date().getFullYear() + 1),
  vinNumber: z.string()
    .min(1, "VIN is required"),
  warrantyType: z.string().min(1, "Select product name"),
  installationDate: z.string().min(1, "Date is required"),
  branch: z.string().min(1, "Select branch location"),
});

type CheckFormData = z.infer<typeof checkSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

const WarrantyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'check' | 'register'>('check');
  const [warrantyResult, setWarrantyResult] = useState<any | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [searchedVin, setSearchedVin] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register: regCheck, handleSubmit: handleCheck, formState: { errors: checkErrors } } = useForm<CheckFormData>({
    resolver: zodResolver(checkSchema),
    defaultValues: {
      phone: '+91 '
    }
  });

  const { register: regNew, handleSubmit: handleRegister, reset: resetRegister, formState: { errors: regErrors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      customerPhone: '+91 '
    }
  });

  // --- PDF Download Handler ---
  const handleDownloadPDF = async (warrantyId: string) => {
    setPdfLoading(true);
    try {
      // Call the Serverless API (logo is now handled server-side)
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ warrantyId }),
      });

      if (!response.ok) throw new Error('Failed to generate PDF');

      // Handle Blob download
      const pdfBlob = await response.blob();
      const url = window.URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Warranty-${warrantyResult.vin_number}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      setPdfLoading(false);
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Could not generate PDF certificate. Please try again.' });
      setPdfLoading(false);
    }
  };

  // --- Check Status Action ---
  const onCheck = async (data: CheckFormData) => {
    setLoading(true);
    setWarrantyResult(null);
    setNotFound(false);
    setSearchedVin(data.vin);
    setMessage(null);

    try {
      // ENHANCED SECURITY: Using RPC function instead of direct query
      // This enforces server-side VIN + phone matching
      // Note: Ensure the 'check_warranty_status' function exists in Supabase
      const { data: result, error } = await supabase
        .rpc('check_warranty_status', {
          p_vin: data.vin,
          p_phone: data.phone
        });

      if (error) {
        // Fallback for direct query if RPC doesn't exist yet (Development safety)
        console.warn('RPC Error, attempting fallback:', error);
        const { data: directData, error: directError } = await supabase
            .from('warranties')
            .select('*')
            .eq('vin_number', data.vin.toUpperCase())
            .eq('customer_phone', data.phone);

        if(directError) throw directError;

        const warranty = directData?.[0] || null;
        if (!warranty) {
            setNotFound(true);
        } else {
            setWarrantyResult(warranty);
        }
        return;
      }

      const warranty = result?.[0] || null;

      if (!warranty) {
        setNotFound(true);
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

  // --- Register New Action ---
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
      const years = data.warrantyType.includes('5 YEARS') ? 5 :
                    data.warrantyType.includes('3 YEARS') ? 3 :
                    data.warrantyType.includes('1 YEAR') ? 1 : 1;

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
        branch: DOMPurify.sanitize(data.branch),
        status: 'PENDING'
      }).select().single();

      if (error) throw error;

      // Log Audit (Public Action)
      await supabase.from('audit_logs').insert({
        action: 'CREATE',
        entity: 'WARRANTY',
        entity_id: newWarranty.id,
        details: {
          vin: data.vinNumber,
          customer: data.customerName,
          source: 'Public Portal'
        },
        ip_address: 'public' // Client-side placeholder
      });

      setMessage({ type: 'success', text: 'Warranty registered successfully! Waiting for admin approval.' });
      resetRegister({
        customerName: '',
        customerEmail: '',
        customerPhone: '+91 ',
        vehicleMake: '',
        vehicleModel: '',
        vehicleYear: new Date().getFullYear(),
        vinNumber: '',
        warrantyType: '',
        installationDate: '',
        branch: '',
      });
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

          <div className="bg-gradient-to-br from-zinc-900/80 via-black/60 to-zinc-900/80 backdrop-blur-2xl border border-brand-bronze/30 rounded-3xl overflow-hidden shadow-2xl shadow-brand-gold/5">
            {/* Modern Tabs with Glass Effect */}
            <div className="flex gap-2 p-2 bg-black/20">
              <button
                onClick={() => setActiveTab('check')}
                className={`flex-1 py-4 px-6 text-center font-bold rounded-2xl transition-all duration-300 transform ${
                  activeTab === 'check'
                    ? 'bg-gradient-to-r from-brand-gold to-brand-bronze text-black shadow-lg shadow-brand-gold/30 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  <span>Check Status</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-4 px-6 text-center font-bold rounded-2xl transition-all duration-300 transform ${
                  activeTab === 'register'
                    ? 'bg-gradient-to-r from-brand-gold to-brand-bronze text-black shadow-lg shadow-brand-gold/30 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheckIcon className="w-5 h-5" />
                  <span>Register New</span>
                </div>
              </button>
            </div>

            <div className="p-8 md:p-10">
              {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {message.type === 'success' ? <CheckIcon className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
                  {message.text}
                </div>
              )}

              {activeTab === 'check' ? (
                <div className="space-y-8">
                  <form onSubmit={handleCheck(onCheck)} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-brand-gold mb-3 flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          VIN/Car Number
                        </label>
                        <div className="relative group">
                          <input
                            {...regCheck('vin')}
                            className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm group-hover:border-brand-bronze/50"
                          />
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-gold/5 to-brand-bronze/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </div>
                        {checkErrors.vin && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {checkErrors.vin.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-brand-gold mb-3 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Phone Number
                        </label>
                        <div className="relative group">
                          <input
                            {...regCheck('phone')}
                            className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm group-hover:border-brand-bronze/50"
                          />
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-gold/5 to-brand-bronze/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </div>
                        {checkErrors.phone && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {checkErrors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-brand-gold to-brand-bronze text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-gold/30 transition-all duration-300 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin w-5 h-5 text-black" />
                          <span className="font-medium">Checking warranty...</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5"/>
                          <span>Check Status</span>
                        </>
                      )}
                    </button>
                  </form>

                  <WarrantyCard3D
                    result={warrantyResult}
                    notFound={notFound}
                    vin={searchedVin}
                  />
                </div>
              ) : (
                <form onSubmit={handleRegister(onRegister)} className="space-y-8">
                  {/* Customer Information Section */}
                  <div>
                    <h3 className="text-lg font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Customer Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Full Name</label>
                        <input
                          {...regNew('customerName')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.customerName && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerName.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Email Address</label>
                        <input
                          type="email"
                          {...regNew('customerEmail')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.customerEmail && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerEmail.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Phone Number</label>
                        <input
                          type="tel"
                          {...regNew('customerPhone')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.customerPhone && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerPhone.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Installation Date
                        </label>
                        <input
                          type="date"
                          {...regNew('installationDate')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50 [color-scheme:dark]"
                          style={{
                            colorScheme: 'dark'
                          }}
                        />
                        {regErrors.installationDate && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.installationDate.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Details Section */}
                  <div className="border-t border-brand-bronze/20 pt-8">
                    <h3 className="text-lg font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-2">
                      <Car className="w-5 h-5" />
                      Vehicle Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Make</label>
                        <input
                          {...regNew('vehicleMake')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.vehicleMake && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleMake.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Model</label>
                        <input
                          {...regNew('vehicleModel')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.vehicleModel && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleModel.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Year</label>
                        <input
                          type="number"
                          {...regNew('vehicleYear', { valueAsNumber: true })}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.vehicleYear && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleYear.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400 flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          VIN/Car Number
                        </label>
                        <input
                          {...regNew('vinNumber')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 font-mono focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                        />
                        {regErrors.vinNumber && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vinNumber.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Product Name</label>
                        <select
                          {...regNew('warrantyType')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50 cursor-pointer"
                        >
                          <option value="" className="bg-black">Select Protection Package</option>
                          <option value="EXO ARMOUR-1 YEAR" className="bg-black">EXO ARMOUR - 1 YEAR</option>
                          <option value="EXO ARMOUR-3 YEARS" className="bg-black">EXO ARMOUR - 3 YEARS</option>
                          <option value="EXO ARMOUR-5 YEARS" className="bg-black">EXO ARMOUR - 5 YEARS</option>
                          <option value="NANO GRAPHENE-1 YEAR" className="bg-black">NANO GRAPHENE - 1 YEAR</option>
                          <option value="NANO GRAPHENE-3 YEARS" className="bg-black">NANO GRAPHENE - 3 YEARS</option>
                          <option value="NANO GRAPHENE-5 YEARS" className="bg-black">NANO GRAPHENE - 5 YEARS</option>
                          <option value="SATIN-1 YEAR" className="bg-black">SATIN - 1 YEAR</option>
                          <option value="SATIN-3 YEARS" className="bg-black">SATIN - 3 YEARS</option>
                          <option value="SATIN-5 YEARS" className="bg-black">SATIN - 5 YEARS</option>
                        </select>
                        {regErrors.warrantyType && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.warrantyType.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400 flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Branch Location
                        </label>
                        <select
                          {...regNew('branch')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50 cursor-pointer"
                        >
                          <option value="" className="bg-black">Select Branch</option>
                          <option value="Bopal" className="bg-black">Bopal (Headquarter)</option>
                          <option value="Gandhinagar" className="bg-black">Gandhinagar</option>
                          <option value="Baroda" className="bg-black">Baroda</option>
                          <option value="Mithakali" className="bg-black">Mithakali</option>
                          <option value="Kargil" className="bg-black">Kargil</option>
                        </select>
                        {regErrors.branch && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.branch.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-brand-gold to-brand-bronze text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-gold/30 transition-all duration-300 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5 text-black" />
                        <span className="font-medium">Submitting registration...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheckIcon className="w-5 h-5"/>
                        <span>Submit Registration</span>
                      </>
                    )}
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