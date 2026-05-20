import NavBar from "./NavBar";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gray-50 ">
      <NavBar />

      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold mb-4">
          Contact Us
        </h1>

        <p className="text-gray-600">
          We'd love to hear from you. Get in touch with us.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto px-8 pb-16">

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-md">

            <h2 className="text-2xl font-semibold mb-6">
              Send a Message
            </h2>

            <form className="flex flex-col gap-4">

              <input
                type="text"
                placeholder="Your Name"
                className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-orange-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>

              <button
                className="bg-orange-500 text-white py-3 rounded-md hover:bg-orange-600"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center gap-8">

            <div className="flex items-center gap-4">
              <FaPhoneAlt size={22} />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope size={22} />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-600">support@nike.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt size={22} />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-600">
                  Moradabad, Uttar Pradesh, India
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;