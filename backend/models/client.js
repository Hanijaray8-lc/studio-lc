const mongoose = require("mongoose");

const defaultAlbums = [
  {
    title: "Wedding Album",
    category: "Wedding",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
    desc: "Elegant wedding albums with luxury finish, lay-flat pages, and custom covers.",
    price: "₹8,000 - ₹25,000",
    details: "Wedding Album details...",
    varieties: [
      {
        img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
        model: "Velvet",
        size: "14x40",
        images: "100",
        pages: "40",
        price: "₹12,000"
      },
      {
        img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
        model: "Glossy",
        size: "12x36",
        images: "80",
        pages: "36",
        price: "₹10,000"
      }
      
    ]
  },
  {
    title: "Birthday Album",
    category: "Birthday",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    desc: "Fun and colorful birthday albums, perfect for kids and family celebrations.",
    price: "₹3,000 - ₹8,000",
    details: "Birthday Album details..."
  },
  // ...add 4 more default albums (Outdoor, Classic, Pre-Wedding, Baby Shoot etc.)
];


const clientSchema = new mongoose.Schema({
  clientId: { type: String, required: true, unique: true }, // <-- Change to Number
  name: String,
  studio: String,
  username: String,
  password: String,
  mobile: String,
  place: String,
  status: String,
  amount: { type: Number, default: 0 },
  receivedAmount: { type: Number, default: 0 },
  pendingAmount: { type: Number, default: 0 },
  planStart: { type: Date },
  planEnd: { type: Date },
  paymentState: { type: String, enum: ["Paid", "Pending"], default: "Pending" },

  studiologo: { type: String },
  studioImages: [String],
  studioDescription: { type: String, default: "hiiii" },
  services: [
    {
      img: String,
      title: String,
      desc: String,
      details: String,
    }
  ],
  albumDescription: { type: String, default: "Explore our variety of albums, categories, and prices...etcc" },
  albums: {
    type: [
      {
        title: String,
        category: String,
        img: String,
        desc: String,
        price: String,
        details: String,
        varieties: [
          {
            img: String,
            model: String,
            size: String,
            images: String,
            pages: String,
            price: String
          }
        ]
      }
    ],
    default: defaultAlbums
  },
  footers: {
    studio: { type: String, default: "STUDIO ART" },
    tag: { type: String, default: "Wedding Film Makers" },
    handle: { type: String, default: "@studioartmdu" },
    copyright: { type: String, default: "© 2023 by Studio Art" },
    made: { type: String, default: "Made with Mediawave IT Solutions" },
    text: { type: String, default: "Studio Art is a wedding Photography and videography based in Tirunelveli..." }
  },
  frames: {
    type: [
      {
        title: String,
        style: String,
        img: String,
        desc: String,
        details: String
      }
    ],
    default: []
  },
  prices: {
    type: [
      {
        title: String,
        img: String,
        priceRange: String,
        packages: [
          {
            model: String,
            amount: String,
            photographer: String,
            camera: String,
            time: String,
            videographer: String,
            details: String
          }
        ]
      }
    ],
    default: [
      {
        title: "Wedding",
        img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
        priceRange: "₹50,000 - ₹2,00,000",
        packages: [
          {
            model: "Classic Wedding",
            amount: "₹50,000",
            photographer: "1 Main Photographer",
            camera: "Canon R6, 24MP, 4K Video",
            time: "8 hours",
            videographer: "1 Videographer",
            details: "Premium Album, 2 Wall Frames, All edited photos"
          },
          {
            model: "Premium Wedding",
            amount: "₹80,000",
            photographer: "2 Photographers",
            camera: "Sony A7IV, 33MP, 4K Video",
            time: "12 hours",
            videographer: "2 Videographers",
            details: "Cinematic Highlights, Drone, Premium Album, 3 Wall Frames"
          }
        ]
      },
      // Add 5 more cards with 2 packages each
      // ...
    ]
  },
  aboutPage: {
    type: Object,
    default: {
      topTitle: "My Love, My Story",
      topText: "Welcome to Studio Art! We believe every love story is unique and deserves to be told beautifully. Our passion is capturing your most cherished moments with creativity and heart......",
      topImg: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
      aboutText1: " Studio Art is a young and dynamic multimedia studio specializing in Ad film making, corporate visual making, wedding cinematic videography, and candid photography in Madurai, Trichy, Chennai, Salem, Coimbatore, Karur, Pondicherry, Bangalore.",
      aboutText2: " We are a team of passionate professionals dedicated to capturing the essence of your special moments through our lenses. With years of experience in the industry, we bring creativity, technical expertise, and a personal touch to every project we undertake.",
      aboutImg: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
      midImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      midTitle: "Our Creative Vision",
      midText: " At Studio Art, we believe that every picture tells a story. Our creative vision is to capture the raw emotions, candid moments, and intricate details that make your event truly special. We strive to create timeless visual narratives that you will cherish forever.",
      ctaTitle: "Let's Capture Your Story Together!",
      ctaText: "Reach out to us for a personalized session or to discuss your upcoming event. We would love to be a part of your journey and help you create lasting memories.",
    }
  },
  contactPage: {
    type: Object,
    default: {
      heroImg: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
      heroTitle: "Contact Studio Art",
      heroSubtitle: "Let’s create beautiful memories together!",
      studioImg: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
      studioTitle: "Studio Art Management",
      studioAddress: "123, Main Road, Madurai, Tamil Nadu, India",
      studioPhone: "+91 98765 43210",
      studioEmail: "studioart@gmail.com",
      studioInstagram: "@studioartmadurai",
      studioWhatsapp: "+91 91234 56789",
      studioMap: "https://maps.googleapis.com/maps/api/staticmap?center=Madurai,Tamil+Nadu,India&zoom=13&size=400x120&maptype=roadmap&markers=color:red%7Clabel:S%7CMadurai,Tamil+Nadu,India",
      descriptionTitle: "Welcome to Studio Art!",
      descriptionText: "Our team is passionate about capturing your most precious moments. Whether it’s a wedding, event, or portrait session, we blend creativity and professionalism to deliver stunning results. Reach out to us for bookings, collaborations, or any queries. We’re always happy to help you create memories that last a lifetime!",
      contactFormTitle: "Send Us a Message",
      contactFormSubtitle: "Fill out the form and our team will get back to you soon!",
      contactSideImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      galleryTitle: "Studio Gallery",
      gallerySubtitle: "Explore our creative work and happy clients!",
      gallery: [
        {
          img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
          title: "Wedding Moments",
          desc: "Capturing the joy and love of your special day.",
          color: "rgba(25,118,210,0.85)",
        },
        {
          img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
          title: "Our Creative Team",
          desc: "Meet the passionate professionals behind Studio Art.",
          color: "rgba(139,94,60,0.85)",
        },
        {
          img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
          title: "Artistic Portraits",
          desc: "Stunning portraits that reflect your personality and style.",
          color: "rgba(92,64,50,0.85)",
        },
      ],
    },
  },
  users: [
  {
    name: String,
    username: String,
    password: String,
    mobile: String,
    place: String,
    event: String,
    date: String,
    status: { type: String, default: "Active" },
    images: [
      {
        folder: String,
        src: String,
        copy: { type: Boolean, default: false }
      }
    ],
    messages: [
      {
        name: String,
        email: String,
        message: String,
        date: { type: Date, default: Date.now }
      }
    ],

     albumselected: {
  type: [String],
  default: []
},
frameselected: {
  type: [String],
  default: []
}
  }
 
],
  
});


module.exports = mongoose.model("client", clientSchema);