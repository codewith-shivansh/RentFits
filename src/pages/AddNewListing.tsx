import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useListings } from '../context/ListingContext';
import type { Listing } from '../context/ListingContext';
import { ChevronLeft, ArrowRight, UploadCloud, CheckCircle2, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const steps = ['Photos', 'Details', 'Pricing', 'Availability', 'Review'];

const AddNewListing = () => {
  const navigate = useNavigate();
  const { addListing } = useListings();
  const [currentStep, setCurrentStep] = useState(0);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    brand: '',
    size: '',
    condition: '',
    description: '',
    rentalPrice: '',
    securityDeposit: '',
    cleaningCharges: '',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80' // Default placeholder for demo
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      // Publish
      const newListing: Listing = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title || 'Untitled Listing',
        price: Number(formData.rentalPrice) || 0,
        duration: '3 Days',
        image: formData.image,
        bookings: 0,
        status: 'Active',
        category: formData.category || 'Category',
        brand: formData.brand || 'Brand',
        size: formData.size || 'M',
        condition: formData.condition || 'Good',
        description: formData.description || '',
      };
      addListing(newListing);
      navigate('/listings');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    } else {
      navigate('/listings');
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-100 shadow-sm min-h-[600px] flex flex-col">
      {/* Wizard Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center mb-6">
          <button onClick={handleBack} className="text-gray-400 hover:text-gray-600 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold text-gray-900 ml-2">Add New Listing</h2>
        </div>
        
        {/* Progress Bar */}
        <div className="flex justify-between items-center relative px-2">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-100 -z-10"></div>
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            return (
              <div key={step} className="flex flex-col items-center bg-white px-2 z-10">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-2 transition-colors",
                  isCompleted ? "bg-green-500 text-white" : isActive ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                )}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : index + 1}
                </div>
                <span className={cn(
                  "text-xs font-semibold",
                  isActive || isCompleted ? "text-gray-900" : "text-gray-400"
                )}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 p-6 sm:p-8">
        {currentStep === 0 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Upload Photos</h3>
            <p className="text-sm text-gray-500">Add up to 10 photos. First photo will be your cover photo.</p>
            
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
              <UploadCloud className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-gray-900 font-semibold">Drag & drop photos here</p>
              <p className="text-sm text-gray-500 mt-1 mb-4">or</p>
              <button className="bg-primary text-white px-6 py-2 rounded-lg font-semibold text-sm">Upload Photos</button>
              <p className="text-xs text-gray-400 mt-4">JPG, PNG (Max 10MB each)</p>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Item Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Title <span className="text-primary">*</span></label>
                <input 
                  type="text" 
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" 
                  placeholder="e.g. Pink Embroidered Bridal Lehenga"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Category <span className="text-primary">*</span></label>
                  <select 
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-white focus:border-primary outline-none"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="">Select Category</option>
                    <option value="Lehenga">Lehenga</option>
                    <option value="Saree">Saree</option>
                    <option value="Jewelry">Jewelry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Brand</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:border-primary outline-none" 
                    placeholder="e.g. Manish Malhotra"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Size <span className="text-primary">*</span></label>
                  <select 
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-white focus:border-primary outline-none"
                    value={formData.size}
                    onChange={(e) => setFormData({...formData, size: e.target.value})}
                  >
                    <option value="">Select Size</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Condition <span className="text-primary">*</span></label>
                  <select 
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-white focus:border-primary outline-none"
                    value={formData.condition}
                    onChange={(e) => setFormData({...formData, condition: e.target.value})}
                  >
                    <option value="">Select Condition</option>
                    <option value="Like New">Like New</option>
                    <option value="Good">Good</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Description <span className="text-primary">*</span></label>
                <textarea 
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:border-primary outline-none min-h-[100px]" 
                  placeholder="Describe your item in detail..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-900">Pricing Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Rental Price <span className="text-primary">*</span></label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <input 
                        type="number" 
                        className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2.5 text-sm focus:border-primary outline-none" 
                        placeholder="499"
                        value={formData.rentalPrice}
                        onChange={(e) => setFormData({...formData, rentalPrice: e.target.value})}
                      />
                    </div>
                    <select className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:border-primary outline-none">
                      <option>for 3 Days</option>
                      <option>for 5 Days</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Security Deposit <span className="text-primary">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                    <input 
                      type="number" 
                      className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2.5 text-sm focus:border-primary outline-none" 
                      placeholder="2000"
                      value={formData.securityDeposit}
                      onChange={(e) => setFormData({...formData, securityDeposit: e.target.value})}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Refundable security amount</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">Cleaning Charges</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                    <input 
                      type="number" 
                      className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2.5 text-sm focus:border-primary outline-none" 
                      placeholder="250"
                      value={formData.cleaningCharges}
                      onChange={(e) => setFormData({...formData, cleaningCharges: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Earnings Estimation */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 self-start">
              <h4 className="font-bold text-gray-900 mb-4">Earnings Estimation</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Base Price</span>
                  <span>₹{formData.rentalPrice || '0'}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Cleaning Charges</span>
                  <span>₹{formData.cleaningCharges || '0'}</span>
                </div>
                <div className="pt-3 border-t border-gray-200 flex justify-between font-bold text-gray-900">
                  <span className="text-green-600">You Earn</span>
                  <span className="text-green-600">₹{Number(formData.rentalPrice) + Number(formData.cleaningCharges)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Set Availability</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Available From <span className="text-primary">*</span></label>
                <input type="date" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Available To <span className="text-primary">*</span></label>
                <input type="date" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:border-primary outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Blocked Dates</label>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-primary-light text-primary text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                  10 Jun - 15 Jun 2024 <X className="w-3 h-3 cursor-pointer" />
                </span>
              </div>
              <button className="text-sm font-semibold text-gray-600 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50">+ Add Blocked Dates</button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">Review Your Listing</h3>
              <button className="text-primary text-sm font-semibold hover:underline">Edit</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Photos</h4>
                <div className="grid grid-cols-2 gap-2">
                  <img src={formData.image} alt="Preview" className="w-full h-24 object-cover rounded-lg" />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Details</h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <span className="text-gray-500">Title</span>
                  <span className="text-gray-900 font-medium truncate">{formData.title || '-'}</span>
                  <span className="text-gray-500">Category</span>
                  <span className="text-gray-900 font-medium">{formData.category || '-'}</span>
                  <span className="text-gray-500">Brand</span>
                  <span className="text-gray-900 font-medium">{formData.brand || '-'}</span>
                  <span className="text-gray-500">Size</span>
                  <span className="text-gray-900 font-medium">{formData.size || '-'}</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Pricing</h4>
                <div className="flex justify-between">
                  <span className="text-gray-500">Rental Price</span>
                  <span className="text-gray-900 font-medium">₹{formData.rentalPrice || '0'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Security Deposit</span>
                  <span className="text-gray-900 font-medium">₹{formData.securityDeposit || '0'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50 rounded-b-xl">
        <button 
          onClick={handleBack}
          className="text-gray-600 font-semibold text-sm hover:text-gray-900 px-4 py-2"
        >
          {currentStep === 0 ? 'Cancel' : '← Back'}
        </button>
        <button 
          onClick={handleNext}
          className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors"
        >
          {currentStep === steps.length - 1 ? 'Publish Listing' : `Next: ${steps[currentStep + 1]}`}
          {currentStep < steps.length - 1 && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default AddNewListing;
