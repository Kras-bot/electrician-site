export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Do you provide free quotes?",
    answer:
      "Yes. We provide clear quotes before work starts so you know exactly what is being recommended and what it will cost.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We cover Luton, North London, Milton Keynes, Bedford, Leighton Buzzard, Harpenden, St Albans, Hitchin, Letchworth Garden City, Stevenage, Hatfield and Wylwen Garden City.",
  },
  {
    question: "Can you help with fault finding and urgent callouts?",
    answer:
      "Yes. We handle fault finding, loss of power issues, tripping circuits and other urgent electrical problems as quickly as possible.",
  },
  {
    question: "Do you carry out landlord and certification work?",
    answer:
      "Yes. We can help with EICR landlord inspections, certification work and other electrical testing requirements where needed.",
  },
  {
    question: "Do you only do domestic electrical work?",
    answer:
      "Domestic work is the main focus, but some additional electrical services can also be discussed depending on the job requirements.",
  },
];
