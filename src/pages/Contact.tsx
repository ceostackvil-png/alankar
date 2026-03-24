import { useState, useEffect, useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

// Reusable hook for scroll-triggered animation
function useScrollAnimation() {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return [ref, isVisible] as const;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const [heroRef, heroVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const [faqRef, faqVisible] = useScrollAnimation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    // Create WhatsApp message with form data
    const whatsappMessage = `Hello! I have an inquiry from Alankar Furniture website.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Inquiry Type: ${formData.inquiryType}
Subject: ${formData.subject}

Message:
${formData.message}

Please get back to me with more information. Thank you!`;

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
    
    // Show success message
    alert('Opening WhatsApp with your inquiry details...');
    
    // Reset form after opening WhatsApp
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      inquiryType: 'general'
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: [
        " +91 9032578687",
      ],
      action: "Call Now"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: [
        "General: alankar_steels@yahoo.com",
      ],
      action: "Send Email"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: [
        "27-20-44, Museum Road",
        "Vijayawada - 520002",
        "Andhra Pradesh, India"
      ],
      action: "Get Directions"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: [
        "Monday - Saturday: 10:00 AM - 8:00 PM",
      ],
      action: "Schedule Visit"
    }
  ];

  const faqs = [
    {
      question: "What is your delivery time?",
      answer: "Standard delivery time is 7-14 business days for in-stock items. Custom orders may take 3-4 weeks depending on specifications."
    },
    {
      question: "Do you offer installation services?",
      answer: "Yes, we provide professional installation services for all our furniture products. Installation charges vary based on product complexity."
    },
    {
      question: "What warranty do you provide?",
      answer: "We offer comprehensive warranties ranging from 2-20 years depending on the product category. All warranties cover manufacturing defects."
    },
    {
      question: "Can I customize furniture according to my requirements?",
      answer: "Absolutely! We specialize in custom furniture solutions. Our design team works closely with clients to create bespoke pieces."
    },
    {
      question: "Do you provide bulk discounts?",
      answer: "Yes, we offer attractive discounts for bulk orders. Contact our sales team for customized pricing based on your requirements."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, bank transfers, UPI, and offer flexible payment terms for corporate clients."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        .fade-slide-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-slide-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className={`py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white fade-slide-up ${
          heroVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We'd love to hear from you! Get in touch with our team for any inquiries, 
              quotes, or support. We're here to help you create the perfect workspace.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Choose your preferred way to reach us
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition text-center">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2 mb-6">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-slate-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Addresses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Factory Locations
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Visit our manufacturing facilities for a firsthand look at our production process
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Factory Address 1 */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-lg transition">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Factory Address - 1</h3>
                  <p className="text-slate-600"></p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Address:</h4>
                  <p className="text-slate-600 leading-relaxed">
                    D.No: 28-241, Ground Floor, KT Rd,<br />
                    Gollapudi, Vijayawada - 520001,<br />
                    Andhra Pradesh
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Contact:</h4>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-orange-600 mr-2" />
                    <a 
                      href="tel:+919247197777" 
                      className="text-slate-600 hover:text-orange-600 transition"
                    >
                      +91 9247197777
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Factory Address 2 */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-lg transition">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Factory Address - 2</h3>
                  <p className="text-slate-600"></p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Address:</h4>
                  <p className="text-slate-600 leading-relaxed">
                    RSNO 21/2, Rayavarapadu village,<br />
                    Vijayawada - 521241,<br />
                    Andhra Pradesh
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Contact:</h4>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-orange-600 mr-2" />
                    <a 
                      href="tel:+919032578687" 
                      className="text-slate-600 hover:text-orange-600 transition"
                    >
                      +91 9032056226
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        ref={contactRef}
        className={`py-20 bg-white fade-slide-up ${
          contactVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Send us a Message
            </h2>
            <p className="text-xl text-slate-600">
              Fill out the form below and we'll connect you via WhatsApp with your inquiry details
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-50 p-8 rounded-lg shadow-sm">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-slate-700 font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Inquiry Type
                </label>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                >
                  <option value="general">General Inquiry</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="custom">Custom Design</option>
                  <option value="bulk">Bulk Order</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                  placeholder="Brief subject of your inquiry"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-slate-700 font-medium mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
                placeholder="Please provide details about your inquiry..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 transition font-medium flex items-center mx-auto"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Send via WhatsApp
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        ref={faqRef}
        className={`py-20 bg-gray-50 fade-slide-up ${
          faqVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-600">
              Find answers to common questions about our products and services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm">
                <button className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition">
                  <span className="font-medium text-slate-900">{faq.question}</span>
                  <span className="text-orange-600">+</span>
                </button>
                <div className="px-6 pb-4">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
