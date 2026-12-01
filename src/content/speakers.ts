import { getCloudinaryUrl } from "@/src/lib/cloudinary";
import type { CircularTestimonial } from "@/src/components/CircularTestimonials/CircularTestimonials";
const abrarPhoto = getCloudinaryUrl("speakers/abrar");
const adarshPhoto = getCloudinaryUrl("speakers/adarsh");
const adityaPhoto = getCloudinaryUrl("speakers/aditya");
const akhilaPhoto = getCloudinaryUrl("speakers/akhila");
const ambikaPhoto = getCloudinaryUrl("speakers/ambika");
const arshdeepPhoto = getCloudinaryUrl("speakers/arshdeep");
const bharathPhoto = getCloudinaryUrl("speakers/bharath");
const guhaPhoto = getCloudinaryUrl("speakers/guha");
const harpreetPhoto = getCloudinaryUrl("speakers/harpreet");
const himanshuPhoto = getCloudinaryUrl("speakers/himanshu");
const maheshPhoto = getCloudinaryUrl("speakers/mahesh");
const neelamPhoto = getCloudinaryUrl("speakers/neelam1");
const ravinPhoto = getCloudinaryUrl("speakers/ravin");
const shariffPhoto = getCloudinaryUrl("speakers/shariff");
const sunilPhoto = getCloudinaryUrl("speakers/sunil");
const swaroopPhoto = getCloudinaryUrl("speakers/swaroop-ghosh");
const sohamPhoto = getCloudinaryUrl("speakers/soham");
const dhiwakarPhoto = getCloudinaryUrl("speakers/dhiwakar");
const pratikshaPhoto = getCloudinaryUrl("speakers/pratiksha");
const chandramaPhoto = getCloudinaryUrl("speakers/chandrama");
const shubhankPhoto = getCloudinaryUrl("speakers/shubhank");
const prajwalPhoto = getCloudinaryUrl("speakers/prajwal");

export type Speaker = Omit<CircularTestimonial, "quote"> & { quote?: string };

export const PREVIOUS_SPEAKERS: Speaker[] = [
  { name: "Aditya Goyal", designation: "SDE", src: adityaPhoto },
  { name: "Akhila Nandakumar", designation: "Vice President", src: akhilaPhoto },
  { name: "Himangshu Shekhar Jha", designation: "Director (SWE-3)", src: himanshuPhoto },
  { name: "Major Ravin Rajan (Retd)", designation: "Assistant Vice President", src: ravinPhoto },
  { name: "Sai Sunil", designation: "Manager, Engineering Applications", src: sunilPhoto },
  { name: "Adarsh U", designation: "SDE", src: adarshPhoto },
  { name: "Dr. Karthik Mahesh", designation: "Manager Deeptech", src: maheshPhoto },
  { name: "Abrar Ahmed", designation: "Cybersecurity & Tech Controls | AI ML Product Security", src: abrarPhoto },
  { name: "Neelam Godihal", designation: "Sr. Software Engineer", src: neelamPhoto, imagePosition: "center 32%" },
  {
    name: "Swaroop Ghosh",
    designation: "COO, R&D Critical Information Protection Leader",
    src: swaroopPhoto,
  },
  {
    name: "Arshdeep Singh",
    designation: "Founder & CEO",
    src: arshdeepPhoto,
    imagePosition: "center center",
  },
  {
    name: "Harpreet Sohan",
    designation: "Creative Designer",
    src: harpreetPhoto,
    imagePosition: "100% 28%",
  },
  {
    name: "Mustafa Shariff",
    designation: "Founder",
    src: shariffPhoto,
    imagePosition: "40% 20%",
  },
  {
    name: "Ambika J",
    designation: "Director of Artificial Intelligence & IEEE Senior Member",
    src: ambikaPhoto,
    imagePosition: "50% 30%",
  },
  {
    name: "Biplab Guha",
    designation: "Venture Architect & Entrepreneur",
    src: guhaPhoto,
    imagePosition: "56% 24%",
  },
   { name: "Bharath KH",
     designation: "Staff Software engineer", 
     src: bharathPhoto },
  { name: "Soham Jadhav", designation: "Software Development Engineer", src: sohamPhoto, imagePosition: "center 20%" },
  { name: "Dhiwakar Kusuma", designation: "Technical Partner Manager", src: dhiwakarPhoto, imagePosition: "center 20%" },
  { name: "Pratiksha Nayak", designation: "Software Development Engineer", src: pratikshaPhoto, imagePosition: "center 20%" },
  { name: "Chandrama Bhowmik", designation: "Director", src: chandramaPhoto, imagePosition: "center 20%" },
  { name: "Shubhank Hugar", designation: "Associate Vice President", src: shubhankPhoto, imagePosition: "center 20%" },
  { name: "Prajwal Uppoor", designation: "SDE 3", src: prajwalPhoto, imagePosition: "center 20%" },
];
