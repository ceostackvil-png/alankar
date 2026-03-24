import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Cart() {
  const { items, removeItem, updateQuantity, clear } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Prices are not shown; this cart is for enquiries only

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields (Name, Email, Phone).');
      return;
    }
    
    // Create WhatsApp message with cart items and customer details
    const cartItemsText = items.map((item, index) => 
      `${index + 1}. ${item.name} - Quantity: ${item.quantity}`
    ).join('\n');

    const whatsappMessage = `Hello! I'm interested in these furniture items from Alankar Furniture:

ITEMS:
${cartItemsText}

CUSTOMER DETAILS:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

${formData.message ? `Additional Details: ${formData.message}` : ''}

Please provide me with pricing and availability information. Thank you!`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp business number WITH country code (91 for India)
    const whatsappNumber = "919032578687";
    
    // Create WhatsApp URL using the most reliable format
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
    
    // Debug: Log everything to console
    console.log('=== WhatsApp Debug Info ===');
    console.log('Phone Number:', whatsappNumber);
    console.log('Original Message:', whatsappMessage);
    console.log('Encoded Message:', encodedMessage);
    console.log('Full WhatsApp URL:', whatsappUrl);
    console.log('URL Length:', whatsappUrl.length);
    console.log('===========================');
    
    // Try opening WhatsApp
    const newWindow = window.open(whatsappUrl, '_blank');
    if (!newWindow) {
      alert('Pop-up blocked! Please allow pop-ups for this site.');
    }
    
    // Don't clear cart - keep items so customer can review or modify
    // Only clear the form fields
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Enquiry Cart</h1>
          <p className="text-gray-600 mt-2">Your enquiry cart is {items.length === 0 ? "empty" : "ready to submit"}.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <p className="text-gray-600 mb-4">Your enquiry cart is empty</p>
              <Link to="/products/category/seating" className="text-orange-600 hover:text-orange-700 font-medium">
                Browse Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm flex gap-4">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <div className="mt-3 flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value || "1"))}
                      className="w-20 px-2 py-1 border border-gray-300 rounded"
                    />
                    <button onClick={() => removeItem(item.id)} className="text-red-600 hover:underline text-sm">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">Price on request</span>
            </div>
            <p className="text-gray-500 text-sm mb-4">This is an enquiry cart. Our team will contact you with a personalized quote.</p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Full name" 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-600" 
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email address" 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-600" 
              />
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Phone" 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-600" 
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Additional details (optional)" 
                rows={4} 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-600" 
              />
              <button 
                type="submit" 
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition font-medium flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Send Enquiry via WhatsApp
              </button>
              {items.length > 0 && (
                <button type="button" onClick={clear} className="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50">Clear Cart</button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


