import React from "react";
import { FaQuestionCircle } from "react-icons/fa";
import faqImage from "../../../assets/house/property-01.jpg"; // use your own image

const faqs = [
  {
    question: "How do I list my property on EstateMart?",
    answer:
      "Simply register as an agent, go to your dashboard, and use the 'Add Property' form to submit your listing.",
  },
  {
    question: "Can I make an offer on any property?",
    answer:
      "Only verified users with buyer roles can make offers on verified properties through the property details page.",
  },
  {
    question: "What types of properties are listed?",
    answer:
      "We feature residential, commercial, and land listings across various locations, all verified by our admin team.",
  },
  {
    question: "How do payments work after my offer is accepted?",
    answer:
      "Once an agent accepts your offer, a 'Pay' button appears. You can then complete the payment securely via Stripe.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-16 px-4   ">
      <div className=" max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 justify-center items-center">
        {/* Left Image */}
        <div className="w-full col-span-2 ">
          <img
            src={faqImage}
            alt="FAQ Illustration"
            className="rounded-lg w-full h-auto "
          />
        </div>

        {/* Right FAQs */}
        <div className="col-span-3">
          <div className="flex items-center gap-2 mb-2 ">
            <span className="p-2 bg-green-200 rounded-full">
              <FaQuestionCircle size={20} className="text-[#077F46]" />
            </span>
            <span className="uppercase font-semibold tracking-widest text-sm">
              FAQs
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="collapse collapse-arrow bg-[#E8F5EC] text-gray-800 border border-[#cce7dc] shadow-md"
              >
                <input type="checkbox" />
                <div className="collapse-title text-lg font-semibold">
                  {faq.question}
                </div>
                <div className="collapse-content">
                  <p className="text-sm text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
