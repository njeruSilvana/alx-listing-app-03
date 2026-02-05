import React, { useState } from 'react';
import { BookingFormProps, BookingFormData } from '@/interfaces';

const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    contact: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
    },
    payment: {
      cardNumber: '',
      expirationDate: '',
      cvv: '',
    },
    billing: {
      streetAddress: '',
      aptSuite: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-2xl font-semibold mb-6">Contact Details</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Silvana"
              value={formData.contact.firstName}
              onChange={(e) => setFormData({
                ...formData,
                contact: { ...formData.contact, firstName: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Muthoni"
              value={formData.contact.lastName}
              onChange={(e) => setFormData({
                ...formData,
                contact: { ...formData.contact, lastName: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input 
              type="email" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="silvana.muthoni@example.com"
              value={formData.contact.email}
              onChange={(e) => setFormData({
                ...formData,
                contact: { ...formData.contact, email: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input 
              type="tel" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="+1 (555) 000-0000"
              value={formData.contact.phoneNumber}
              onChange={(e) => setFormData({
                ...formData,
                contact: { ...formData.contact, phoneNumber: e.target.value }
              })}
            />
          </div>
        </div>

        {/* Payment Information */}
        <h2 className="text-2xl font-semibold mb-6 mt-8">Pay with</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Number
          </label>
          <input 
            type="text" 
            className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            placeholder="1234 5678 9012 3456"
            value={formData.payment.cardNumber}
            onChange={(e) => setFormData({
              ...formData,
              payment: { ...formData.payment, cardNumber: e.target.value }
            })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expiration Date
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="MM/YY"
              value={formData.payment.expirationDate}
              onChange={(e) => setFormData({
                ...formData,
                payment: { ...formData.payment, expirationDate: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVV
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="123"
              value={formData.payment.cvv}
              onChange={(e) => setFormData({
                ...formData,
                payment: { ...formData.payment, cvv: e.target.value }
              })}
            />
          </div>
        </div>

        {/* Billing Address */}
        <h2 className="text-2xl font-semibold mb-6 mt-8">Billing Address</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Street Address
          </label>
          <input 
            type="text" 
            className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            placeholder="123 Main Street"
            value={formData.billing.streetAddress}
            onChange={(e) => setFormData({
              ...formData,
              billing: { ...formData.billing, streetAddress: e.target.value }
            })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Apt/Suite (Optional)
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Apt 4B"
              value={formData.billing.aptSuite}
              onChange={(e) => setFormData({
                ...formData,
                billing: { ...formData.billing, aptSuite: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Mombasa"
              value={formData.billing.city}
              onChange={(e) => setFormData({
                ...formData,
                billing: { ...formData.billing, city: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              County
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="MBSA"
              value={formData.billing.state}
              onChange={(e) => setFormData({
                ...formData,
                billing: { ...formData.billing, state: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Postal Code
            </label>
            <input 
              type="text" 
              className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="10001"
              value={formData.billing.zipCode}
              onChange={(e) => setFormData({
                ...formData,
                billing: { ...formData.billing, zipCode: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <input 
            type="text" 
            className="border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            placeholder="Kenya"
            value={formData.billing.country}
            onChange={(e) => setFormData({
              ...formData,
              billing: { ...formData.billing, country: e.target.value }
            })}
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          disabled={isLoading}
          className="mt-6 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-md w-full font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Confirm & Pay'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;