import React from "react";

function ContactUs() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">Contact Us</h1>
          <p className="text-gray-600 text-lg">
            We'd love to hear from you. Get in touch with us for any inquiries
            or support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              Get In Touch
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-700">
                  Office Address
                </h3>
                <p className="text-gray-600">
                  A-96 sector 63, noida U.P.(201301), Uttar Pradesh India
                  <br />
                  Uttar Pradesh, India - 201301
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-700">
                  Phone Number
                </h3>
                <p className="text-gray-600">+91 9212186000, +919643186000</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-700">
                  Email Address
                </h3>
                <p className="text-gray-600">pradeep@ehunt24.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-700">
                  Working Hours
                </h3>
                <p className="text-gray-600">
                  Monday – Saturday: 10:00 AM – 07:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Customer Support Section */}
        <div className="bg-white shadow-lg rounded-xl p-8 mt-10">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Customer Support
          </h2>

          <p className="text-gray-600 mb-4">
            Our support team is available to assist you with:
          </p>

          <ul className="grid md:grid-cols-2 gap-4">
            <li className="bg-gray-100 p-4 rounded-lg">
              ✔ Product Information and Inquiries
            </li>
            <li className="bg-gray-100 p-4 rounded-lg">✔ Technical Support</li>
            <li className="bg-gray-100 p-4 rounded-lg">✔ Service Requests</li>
            <li className="bg-gray-100 p-4 rounded-lg">
              ✔ Order-Related Questions
            </li>
            <li className="bg-gray-100 p-4 rounded-lg">✔ General Assistance</li>
            <li className="bg-gray-100 p-4 rounded-lg">✔ Customer Feedback</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
