export interface FAQItem {
  question: string;
  answer: string;
  category: 'Advertisers' | 'Operations' | 'Measurement' | 'Drivers';
}

export const FAQS: FAQItem[] = [
  {
    question: 'How does Samne differ from traditional exterior auto-rickshaw ads (hoods/stickers)?',
    answer:
      'Exterior rickshaw ads (hoods and rear wraps) are viewed fleetingly by passing pedestrians and trailing cars, often obscured by mud, rain, and traffic. Samne places illuminated, high-definition advertising frames INSIDE the vehicle, directly facing the passenger. This delivers an unbroken 15–25 minute captive dwell time at a comfortable 0.5-meter reading distance, enabling complex storytelling and measurable QR engagement.',
    category: 'Advertisers',
  },
  {
    question: 'Are the advertising frames illuminated during night rides?',
    answer:
      'Yes. Every Samne frame features built-in edge-lit illumination powered by the vehicle’s electrical system. This ensures your brand creative remains vibrantly visible day and night, standing out prominently during evening commute hours (7 PM – 11 PM) when passenger attention is highest.',
    category: 'Operations',
  },
  {
    question: 'How do you measure and verify campaign execution?',
    answer:
      'Every campaign includes physical photo audits upon deployment, vehicle registration logs, and cluster-based tracking. For interactive campaigns, we integrate UTM-tagged QR codes that track real-time scans, time of day, and engagement rates. We never fabricate proxy metrics; we report verified physical deployments and direct scan telemetry.',
    category: 'Measurement',
  },
  {
    question: 'Which Mumbai areas does Samne cover?',
    answer:
      'Our active transit network operates prominently across Mumbai Western Suburbs, with autos continuing naturally along connecting routes across the city. This gives brands strong suburban density alongside organic onward reach.',
    category: 'Advertisers',
  },
  {
    question: 'What is the minimum pilot campaign size and duration?',
    answer:
      'Our Starter Pilot deploys 50 auto-rickshaws for 30 days, and our High-Density Pilot scales to 100 auto-rickshaws. We also support Custom Pilots tailored directly with our team.',
    category: 'Advertisers',
  },
  {
    question: 'How do auto-rickshaw drivers benefit from partnering with Samne?',
    answer:
      'Samne is built on an ethical, driver-first model. Partner drivers receive recurring passive compensation for hosting the advertising frame, alongside free hardware maintenance. This provides reliable supplemental income that directly supports driver families across Mumbai.',
    category: 'Drivers',
  },
  {
    question: 'What are the creative specifications and lead time for launch?',
    answer:
      'We require high-resolution artwork (vector PDF or TIFF at 300 DPI) formatted to our standard portrait backlit frame dimensions. Once artwork is approved, printing, fabrication, and physical fleet installation typically take 5 to 7 business days.',
    category: 'Operations',
  },
];
