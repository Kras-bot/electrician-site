export type Testimonial = {
  id: string;
  authorName: string;
  location: string;
  rating: number;
  reviewDate: string;
  serviceLabel: string;
  reviewText: string;
  sourceName: string;
  sourceUrl: string;
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    authorName: "Moynul Khan",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "I needed an EV charger installed and the cabling back to the consumer unit wasn’t straightforward. Eisa talked me through the options, came up with a good solution and got it all done professionally and neatly. Very reasonably priced and no hassle at all. Really happy with the work and would definitely recommend PowerPro Contractors Ltd.",
    sourceName: "Google",
    sourceUrl: "",
    featured: true,
  },
  {
    id: "testimonial-2",
    authorName: "Mus Hay",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "Called Eisa out to fault-find an issue on the upstairs socket ring. He quickly identified the problem, explained what was going on, and got it sorted efficiently. Professional, knowledgeable, and tidy. Would definitely use again",
    sourceName: "Google",
    sourceUrl: "",
    featured: false,
  },
  {
    id: "testimonial-3",
    authorName: "Hasnain Yasir",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "Eisa was very professional and fixed the wiring issue in my house, highly recommend to everyone",
    sourceName: "Google",
    sourceUrl: "",
    featured: false,
  },
  {
    id: "testimonial-4",
    authorName: "Isaac Adejorin-Johnson",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "Eisa and his work colleague were very professional, listened patiently to all we needed done, proffered some advice/suggestions & expertly completed the tasks they were called to do, going the extra miles in the process. I'll recommend to any prospective clients.",
    sourceName: "Google",
    sourceUrl: "",
    featured: false,
  },
  {
    id: "testimonial-5",
    authorName: "Hawraz",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "We enquired PowerPro about a new fuseboard and rewiring our house, They were extremelly helpful and came within a week and got to the work done in the best way possible Will recommend to anyone, great contractors!",
    sourceName: "Google",
    sourceUrl: "",
    featured: false,
  },
  {
    id: "testimonial-6",
    authorName: "Quazi Haq",
    location: "",
    rating: 5,
    reviewDate: "",
    serviceLabel: "",
    reviewText: "He was very good. Came to my in house in an emergency and sorted my problem. Would definitely recommend him.",
    sourceName: "Google",
    sourceUrl: "",
    featured: false,
  },
];
