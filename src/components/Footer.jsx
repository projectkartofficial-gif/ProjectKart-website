import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black-100 py-6 border-t border-secondary">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        <h2 className="text-white text-xl font-bold">
          Project Kart
        </h2>

        <p className="text-secondary text-sm mt-3 md:mt-0">
          © 2026 Project Kart. All Rights Reserved.
        </p>

        <div className="flex gap-4 mt-3 md:mt-0">

          <a
            href="https://github.com/projectkartofficial-gif"
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/project-kart-40b2a1419/"
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://m.youtube.com/%40ProjectKart004?fbclid=PAb21jcASnaJZleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaciDVt9pE_uh3AeGdeRJVkIGVzBTViVx5ik_ns-KG7-FZ76fJ_imRbp9w-_RA_aem_j0wXYesCc3d1Vxtmxn6_4w"
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-white"
          >
            Youtube
          </a>
          <a
            href="https://www.instagram.com/projectkart_official004?igsh=MWg3a2RsOTJ5Z3MxMw=="
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-white"
          >
            Instagram
          </a>



        </div>

      </div>
    </footer>
  );
};

export default Footer;