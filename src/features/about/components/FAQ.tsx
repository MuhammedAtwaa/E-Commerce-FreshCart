"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I place an order on FreshCart?",
      answer:
        "Placing an order is simple! Browse our products, add items to your cart, and proceed to checkout. You can choose from multiple payment methods and select your preferred delivery time.",
    },
    {
      question: "What areas do you deliver to?",
      answer:
        "We currently deliver to over 50 cities across the country. Check our service area map on the website or enter your postal code during checkout to see if we deliver to your location.",
    },
    {
      question: "How fresh are the products?",
      answer:
        "All our products are sourced fresh daily from trusted suppliers. Most items are picked and delivered within 24 hours, ensuring maximum freshness.",
    },
    {
      question: "Can I return or exchange products?",
      answer:
        "If you're not satisfied with any product, we offer free returns and exchanges within 7 days. Contact our customer service team, and we'll make it right.",
    },
    {
      question: "Do you offer organic products?",
      answer:
        "Yes! We have a dedicated section for organic and natural products. All organic items are certified and sourced from verified suppliers.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order is placed, you'll receive real-time updates via SMS and email. You can also track your delivery in the FreshCart app or website.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Find answers to common questions about FreshCart and our services
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-between"
              >
                <span>{faq.question}</span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-primary-600 transition-transform ${
                    expandedIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
