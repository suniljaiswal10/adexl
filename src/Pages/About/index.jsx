import React from "react";

function AboutUs() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Page Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">About Us</h1>
          <p className="text-gray-600 text-lg">
            Delivering innovative solutions with quality and reliability.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white shadow-lg rounded-xl p-10">
          <p className="text-gray-700 leading-8 mb-8">
            Adexl Technologies Private Limited brings Better Services and Low
            Rate to IT/Telecom /Security Surveillance/ Access and Door Control
            Systems/IT & Telecom Hardware while helping customers EPABX IPABX
            CCTV Biometric Door Controller. We are also Deal with ANC Services
            of EPABX/IP Camera/ Inter-Com
          </p>

          <p className="text-gray-700 leading-8 mb-8">
            System/Networking/Computer/Server/Printer/Boimetric/Door Access
            Control/IP Phone/Head Phones Adexl Technologies Private Limited
            provide Security Base Solutions and IT Support on Contract Base or
            Call Base Adexl is premium partner of Syntel (Arvind Limited), K7
            Security, Boimax, ESSL, Matrix etc.
          </p>

          {/* Mission */}
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-8">
              Our mission is to provide high-quality products and innovative
              solutions that enhance productivity, improve efficiency, and
              contribute to the success of our customers.
            </p>
          </div>

          {/* Vision */}
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-700 leading-8">
              Our vision is to become a trusted leader in delivering
              technology-driven solutions while maintaining the highest
              standards of quality, integrity, and customer satisfaction.
            </p>
          </div>

          {/* Why Choose Us */}
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Why Choose Us?
            </h2>

            <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ High-quality products and services
              </li>
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ Customer-focused approach
              </li>
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ Reliable and innovative solutions
              </li>
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ Experienced and dedicated team
              </li>
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ Commitment to excellence
              </li>
              <li className="bg-gray-100 p-4 rounded-lg">
                ✔ Timely support and assistance
              </li>
            </ul>
          </div>

          {/* Commitment */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Our Commitment
            </h2>
            <p className="text-gray-700 leading-8">
              We are dedicated to delivering exceptional value through
              continuous innovation, professional service, and a passion for
              exceeding customer expectations. Our goal is to grow together with
              our customers and become a trusted partner for their long-term
              success.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
