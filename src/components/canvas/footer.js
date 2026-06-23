import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#050816] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-cyan-400">
              Project Kart
            </h2>

            <p className="mt-4 text-gray-400 text-sm leading-7">
              Transforming Ideas into Innovative Products through
              AI, IoT, Hardware Design, and 3D Printing.
            </p>
          </div>


          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Services
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>AI Solutions</li>
              <li>Hardware Design</li>
              <li>PCB Design</li>
              <li>3D Printing</li>
            </ul>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">

              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#services">Services</a>
              </li>

              <li>
                <a href="#projects">Projects</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>

            </ul>

          </div>


          {/* Social */}
          <div>

            <h3 className="text-xl font-semibold mb-4">
              Connect
            </h3>


            <div className="flex gap-4 text-2xl">

              <a href="#">
                <FaFacebook />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaGithub />
              </a>

            </div>

          </div>

        </div>


        <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-400">

          © {new Date().getFullYear()} Project Kart.
          All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}