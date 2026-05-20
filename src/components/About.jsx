
import NavBar from "./NavBar";
import { FaShippingFast, FaMedal, FaHeadset } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-gray-50 ">
      <NavBar />

      {/* Hero Section */}
      <div className="text-center py-16 px-6">
        <h1 className="text-5xl font-bold mb-4">
          About Us
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          We believe every step matters. Our mission is to provide
          stylish, comfortable, and high-quality footwear for everyone.
        </p>
      </div>

      {/* Story Section */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              alt="Shoes"
              className="rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Our Story
            </h2>

            <p className="text-gray-600 leading-7">
              Founded with a passion for innovation and performance,
              we design footwear that combines comfort, durability,
              and style. Whether you're an athlete or a casual
              wearer, our shoes are made to support your journey.
            </p>
          </div>

        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto py-16 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <FaMedal size={40} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Premium Quality
            </h3>
            <p className="text-gray-600">
              High-quality materials for long-lasting comfort.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <FaShippingFast size={40} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Quick and reliable shipping worldwide.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <FaHeadset size={40} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              24/7 Support
            </h3>
            <p className="text-gray-600">
              Friendly customer support whenever you need help.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;