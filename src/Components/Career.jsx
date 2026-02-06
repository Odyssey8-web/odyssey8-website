import React ,{useState} from "react";
import Header from "./Header";
import Footer from "./Footer";
import { db } from "../Firebase/firebase.js";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import toast from 'react-hot-toast';


const Careers = () => {

    const [isModalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", reason: "", resumeURL: "", jobTitle: "" });

    const jobs = [
    {
      title: "Digital Marketing Executive",
      type: "Full-time",
      location: "Bengaluru, India",
      description:
        "Drive our digital presence through social media, content creation, and online marketing campaigns.",
      requirements: [
        "Degree in Marketing or Digital Media",
        "2+ years of digital marketing experience",
        "Proficiency in social media platforms",
        "Creative thinking and analytical skills"
      ]
    },
    {
      title: "Sales",
      type: "Full-time",
      location: "Gurgao, India",
      description:
        "Drive growth by building client relationships and closing travel service deals.",
      requirements: [
        "Bachelor's degree in Business, Marketing, or related field",
        "2+ years experience in sales or business development",
        "Strong negotiation and interpersonal skills",
      ]
    },
    {
      title: "Team Lead - Travel consultants",
      type: "Full-time",
      location: "Noida, India",
      description:
        "Lead and mentor the sales team to drive growth and establish strong client relationships.",
      requirements: [
        "Bachelor's degree in Business, Marketing, or a related field",
        "4+ years of experience in sales or business development",
        "Strong leadership and team management skills",
        "Proven track record of achieving sales targets"
      ]
    },
   {
    title: "Graphic Designer",
    type: "Full-time (Hybrid)",
    location: "Gurgaon, India",
    description: "Create visually stunning designs that communicate our brand identity and marketing messages effectively.",
    requirements: [
      "2–3 years of professional design experience",
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)",
      "Strong portfolio showcasing creative design work",
      "Experience with UI/UX design principles (preferred)",
      "Knowledge of current design trends and technologies",
      "Ability to work collaboratively in a team environment",
      "Excellent time management and organizational skills"
    ],
  },
    {
      title: "Operations Executive",
      type: "Full-time",
      location: "Noida, India",
      description:
        "Ensure smooth day-to-day operations and support travel-related logistics.",
      requirements: [
        "Bachelor’s degree in Business, Travel, or Hospitality",
        "1–2 years of operations or backend support experience",
        "Strong organizational and problem-solving abilities",
        "Familiarity with travel software and CRM tools"
      ]
    }
  ];


   const handleOpenModal = (title) => {
    setFormData({ ...formData, jobTitle: title });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await addDoc(collection(db, 'jobApplications'), {
      name: formData.name,
      email: formData.email,
      reason: formData.reason,
      resumeURL: formData.resumeURL,
      jobTitle: formData.jobTitle,
      submittedAt: serverTimestamp()
    });

    toast.success('Application submitted successfully!');

    setFormData({ name: '', email: '', reason: '', resumeURL: '', jobTitle: '' });
    setModalOpen(false);
  } catch (err) {
    console.error(err);
    toast.error('Submission failed. Try again.');
  }
};


  return (
    <div className="font-[Inter] bg-white text-gray-800">
        {/* Header Component */}
        <Header />
      {/* Header */}
      {/* <header className="px-4 py-16 text-center text-white bg-gradient-to-r from-blue-900 to-blue-500">
        <h1 className="text-4xl font-bold">
          Join Our <span className="text-yellow-400">Journey</span>
        </h1>
        <p className="mt-4 text-lg">Build a career that takes you places</p>
        <p className="max-w-2xl mx-auto mt-2 text-sm">
          At Odyssey8, we’re not just creating trips — we’re crafting dreams and building careers that inspire wanderlust
        </p>
      </header> */}

      <header className="relative px-6 py-12 overflow-hidden text-center text-white bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-800">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute w-32 h-32 bg-purple-500 rounded-full top-1/4 left-1/4 mix-blend-screen animate-pulse"></div>
        <div className="absolute w-40 h-40 bg-blue-400 rounded-full bottom-1/3 right-1/3 mix-blend-screen animate-pulse animation-delay-2000"></div>
        <div className="absolute w-24 h-24 bg-indigo-300 rounded-full top-1/3 right-1/4 mix-blend-screen animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating airplane icon */}
      <div className="absolute w-12 h-12 text-yellow-300 top-1/4 left-1/6 animate-float">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">
            Explore Careers
          </span>
          <br />
          <span className="text-white">Beyond Boundaries</span>
        </h1>
        
        <p className="mt-6 text-xl font-light md:text-2xl">
          Where <span className="font-medium text-yellow-300">passion meets profession</span>
        </p>
        
        <div className="max-w-2xl mx-auto mt-8">
          <p className="text-lg leading-relaxed">
            At Odyssey8, we don't just plan trips — we craft experiences and build careers that inspire global adventures.
          </p>
        </div>
        
        {/* Animated CTA */}
        <button className="px-8 py-3 mt-12 font-bold text-gray-900 transition-all duration-300 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:shadow-lg hover:shadow-yellow-500/30 animate-bounce">
          View Open Positions
        </button>
      </div>
    </header>


      

      {/* Why Join Section */}
      <section className="max-w-6xl px-4 py-16 mx-auto">
        <h2 className="mb-10 text-3xl font-bold text-center">
          Why Choose <span className="text-yellow-400">Odyssey8?</span>
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "https://img.icons8.com/color/48/globe--v1.png",
              title: "Travel Opportunities",
              text: "Explore destinations firsthand to better serve our customers"
            },
            {
              icon: "https://img.icons8.com/color/48/training.png",
              title: "Learning & Development",
              text: "Continuous training and skill development programs"
            },
            {
              icon: "https://img.icons8.com/color/48/group-background-selected.png",
              title: "Team Culture",
              text: "Work with passionate travelers who love what they do"
            },
            {
              icon: "https://img.icons8.com/?size=100&id=114073&format=png&color=FD7E14",
              title: "Work-Life Balance",
              text: "Flexible schedules and generous vacation policies"
            }
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 text-center transition-all bg-white shadow-md rounded-xl hover:shadow-xl"
            >
              <img src={feature.icon} alt={feature.title} className="w-10 mx-auto mb-4" />
              <h4 className="mb-2 text-lg font-semibold">{feature.title}</h4>
              <p className="text-sm text-gray-600">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job Listings */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-4 text-3xl font-bold text-center">
            Current <span className="text-blue-600">Openings</span>
          </h2>
          <p className="mb-12 text-center text-gray-600">
            Find your perfect role in the travel industry
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {jobs.map((job, idx) => (
              <div
                key={idx}
                className="relative w-full max-w-md p-6 overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <span className="px-3 py-1 text-xs text-blue-700 bg-blue-100 rounded-full">
                    {job.type}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                  <span>📌 {job.title}</span>
                  <span>📍 {job.location}</span>
                </div>
                <p className="mb-4 text-sm text-gray-700">{job.description}</p>
                <h4 className="mb-2 font-semibold text-gray-900">Requirements</h4>
                <ul className="mb-4 text-sm text-gray-700 list-disc list-inside">
                  {job.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
                <button
                    onClick={() => handleOpenModal(job.title)}
                 className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-md apply-btn hover:bg-blue-700">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Modal */}
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg w-[90%] max-w-md relative">
            <button
              className="absolute text-gray-400 top-2 right-3 hover:text-black"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>
            <h3 className="mb-4 text-xl font-bold">Apply for {formData.jobTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Why should we hire you?</label>
                <textarea
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium">Resume URL (Google Drive / Dropbox)</label>
                <input
                  type="url"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={formData.resumeURL}
                  onChange={(e) => setFormData({ ...formData, resumeURL: e.target.value })}
                />
              </div>
              <button type="submit" className="w-full py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}



      

      {/* Application Process */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="mb-2 text-3xl font-bold">
            Application <span className="text-blue-600">Process</span>
          </h2>
          <p className="mb-8 text-gray-600">Your journey to joining Odyssey8 in 4 simple steps</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Apply Online", "Initial Screening", "Interview Process", "Welcome Aboard"].map((step, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 text-xl font-bold text-white bg-blue-600 rounded-full">
                  0{i + 1}
                </div>
                <h4 className="mb-1 text-lg font-semibold">{step}</h4>
                <p className="text-sm text-gray-600">
                  {[
                    "Submit your application through our portal",
                    "HR team reviews your profile and experience",
                    "Meet with our team leaders and department heads",
                    "Join the Odyssey8 family and start your journey"
                  ][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Footer Component */}
        <Footer />
      
    </div>
  );
};

export default Careers;
