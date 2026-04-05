import React, { useState } from 'react';
import { Search, MessageSquare, AtSign, Phone, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/Button';

const faqs = [
  {
    question: "How do I export my end-of-year tax statements?",
    answer: 'Navigate to the "Transactions" tab and select the "Tax Center" from the top-right menu. From there, you can generate PDF or CSV formats of all consolidated statements for the previous fiscal year.'
  },
  {
    question: "Can I manage multiple entity accounts under one login?",
    answer: "Yes, Zorvyn supports Portfolio Grouping. You can link personal, corporate, and trust accounts through your Settings panel and toggle between them using the Workspace Switcher in the top bar."
  },
  {
    question: "What are the current wire transfer limits for Premium members?",
    answer: "Premium members enjoy expanded daily limits of up to ₹500,000 for domestic wires and ₹250,000 for international SWIFT transfers. Limits can be temporarily increased by contacting your dedicated Concierge."
  },
  {
    question: "How is my data secured at Zorvyn Finance?",
    answer: "We employ AES-256 bank-grade encryption at rest and TLS 1.3 in transit. Furthermore, our platform utilizes multi-signature authorization for all high-value outbound movements of funds."
  }
];

export function Support() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-12">
      
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="inline-block px-3 py-1 bg-emerald-300 text-emerald-900 text-xs font-bold uppercase tracking-wider rounded-full">
            Concierge Support
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            How can we <br/><span className="text-indigo-600 dark:text-indigo-400 italic">elevate</span> your <br/>experience today?
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md">
            Access our prioritized knowledge base or connect directly with our wealth management consultants.
          </p>
          
          <div className="relative max-w-md mt-8">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input 
              type="text" 
              className="block w-full pl-11 pr-32 py-4 border-none bg-white dark:bg-slate-900 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white text-base" 
              placeholder="Search for 'Tax Documents' or 'Wire..." 
            />
            <div className="absolute inset-y-2 right-2">
              <button className="bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-2 rounded-full font-medium transition-colors h-full">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="relative h-[400px] lg:h-[500px] w-full hidden md:block">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
            alt="Support Office" 
            className="absolute inset-0 w-full h-full object-cover rounded-[3rem] shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-4 pr-6 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-400 text-emerald-900 flex items-center justify-center rounded-full shrink-0">
              <Zap className="w-6 h-6 fill-emerald-900" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Response Time</p>
              <p className="text-slate-900 dark:text-white font-bold">&lt; 2 Minutes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm flex flex-col h-full border border-slate-100 dark:border-slate-800">
          <div className="w-14 h-14 bg-indigo-200 text-indigo-700 flex items-center justify-center rounded-full mb-6 shrink-0">
            <MessageSquare className="w-7 h-7 fill-indigo-700" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Live Concierge</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex-1">
            Instant messaging with our senior finance experts for real-time assistance.
          </p>
          <button className="w-full py-3 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl font-semibold transition-colors">
            Start Chat
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm flex flex-col h-full border border-slate-100 dark:border-slate-800">
          <div className="w-14 h-14 bg-emerald-300 text-emerald-800 flex items-center justify-center rounded-full mb-6 shrink-0">
            <AtSign className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Priority Email</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex-1">
            For detailed inquiries requiring document review and complex analysis.
          </p>
          <button className="w-full py-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold transition-colors">
            Send Ticket
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm flex flex-col h-full border border-slate-100 dark:border-slate-800">
          <div className="w-14 h-14 bg-rose-200 text-rose-700 flex items-center justify-center rounded-full mb-6 shrink-0">
            <Phone className="w-7 h-7 fill-rose-700" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Direct Line</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex-1">
            Dedicated priority line for Zorvyn Premium members only.
          </p>
          <div className="mt-auto flex items-center justify-center py-3">
             <span className="font-bold text-slate-900 dark:text-white text-lg">+1 (800) ZORVYN-PR</span>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto pt-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Frequently Asked Questions</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Find quick answers to common wealth management topics.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer transition-all hover:border-slate-200 dark:hover:border-slate-700"
              onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-slate-900 dark:text-white">{faq.question}</h4>
                {openFaq === index ? (
                  <ChevronUp className="w-5 h-5 text-slate-500 shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 ml-4" />
                )}
              </div>
              
              {openFaq === index && (
                <div className="mt-4 text-slate-500 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
                  {faq.answer.includes("Transactions") ? (
                    <span dangerouslySetInnerHTML={{ __html: faq.answer.replace("Transactions", '<span class="text-indigo-600 dark:text-indigo-400 font-medium">Transactions</span>') }} />
                  ) : faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
