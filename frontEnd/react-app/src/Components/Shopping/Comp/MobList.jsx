import RealMe from './MobileImg/Realme_GT.jpg';
import IQOO from './MobileImg/iqoo-13.jpg';
import SamsungS24 from './MobileImg/Samsung-Galaxy-S24-Ultra.jpg';
import motoEdge50 from './MobileImg/moto-edge50-removebg-preview.png';
import OnePlus12 from './MobileImg/onePlus12.png';
import OnePlusFold from './MobileImg/onePlusFold.png';
import googlePixel from './MobileImg/googlePixel.png';

const mobilePhones = [
  {
    name: "IQOO 13",
    price: "₹50,000",
    image: IQOO,
    specs: {
      RAM: ["12 GB", "16 GB"],
      ROM: ["256 GB", "512 GB"],
      Battery: "6000mAh",
    },
    externalLink: "https://www.iqoo.com/in/products/param/iqoo13",
  },
  {
    name: "RealMe GT",
    price: "₹40,000",
    image: RealMe,
    specs: {
      RAM: ["8 GB", "12 GB"],
      ROM: ["128 GB", "256 GB"],
      Battery: "5000mAh",
    },
    externalLink: "https://www.realme.com/global/realme-gt-7-pro",
  },
  {
    name: "S24 Ultra",
    price: "₹1,20,000",
    image: SamsungS24,
    specs: {
      RAM: ["12 GB", "16 GB"],
      ROM: ["512 GB", "1 TB"],
      Battery: "5000mAh",
    },
    externalLink: "https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/"
  },
  {
    name: "Edge 50",
    price: "₹45,000",
    image: motoEdge50,
    specs: {
      RAM: ["8 GB", "12 GB"],
      ROM: ["128 GB", "256 GB"],
      Battery: "4600mAh",
    },
    externalLink: "https://www.motorola.in/smartphones-motorola-edge-50/p?skuId=445"
  },
  {
    name: "1+ 12",
    price: "₹55,000",
    image: OnePlus12,
    specs: {
      RAM: ["12 GB", "16 GB"],
      ROM: ["256 GB", "512 GB"],
      Battery: "4800mAh",
    },
    externalLink: "https://www.oneplus.in/oneplus-12"
  },
  {
    name: "1+ Fold",
    price: "₹1,10,000",
    image: OnePlusFold,
    specs: {
      RAM: ["16 GB"],
      ROM: ["512 GB"],
      Battery: "4500mAh",
    },
    externalLink: "https://www.oneplus.in/open"
  },
  {
    name: "Pixel",
    price: "₹70,000",
    image: googlePixel,
    specs: {
      RAM: ["8 GB", "12 GB"],
      ROM: ["128 GB", "256 GB"],
      Battery: "4700mAh",
    },
    externalLink: "https://store.google.com/category/phones?hl=en-GB&pli=1"
  },
];

export default mobilePhones;
