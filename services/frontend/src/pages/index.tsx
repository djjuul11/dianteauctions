import SEO from '../components/SEO';
import Link from 'next/link';
import React from 'react';

const Home = () => {
  return (
    <>
      <SEO
        title="Home"
        description="AuctionWeb is a full‑stack auction marketplace demo. Browse listings, place bids, and create your own auctions. Built with Next.js, TypeScript, and a microservices architecture."
        path="/"
        ogType="website"
      />
      <section className="xl:bg-contain bg-top bg-no-repeat">
        <div className="flex flex-wrap items-center -mx-3">
          <div className="w-full lg:w-1/2 px-3">
            <div className="py-12">
              <div className="max-w-lg lg:max-w-md mx-auto lg:mx-0 mb-8 text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl mb-4 font-bold font-heading">
                  <span>A </span>
                  <span className="text-indigo-600">full‑stack</span>
                  <span> auction marketplace</span>
                </h2>
                <p className="mb-8 text-gray-700 leading-relaxed">
                  This demo showcases a microservices architecture using
                  TypeScript, Node.js, MySQL, Docker, and Kubernetes on the
                  backend, with React, Next.js, Tailwind CSS, and Emotion on the
                  frontend. Not a real store; data resets regularly.
                </p>
              </div>
              <div className="text-center lg:text-left">
                <Link href="/listings">
                  <a className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" aria-label="Browse auction listings">
                    Browse Listings
                  </a>
                </Link>
                <a
                  className="ml-3 text-indigo-600 hover:underline"
                  href="https://github.com/jarrodjm/auction-website"
                  aria-label="View source code on GitHub"
                >
                  View the Code
                </a>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-3 lg:bg-blueGray-50 mb-12 lg:mb-0">
            <div className="flex items-center justify-center">
              <img
                className="lg:max-w-lg"
                src="https://shuffle.dev/metis-assets/illustrations/working-from-airport.png"
                alt="Illustration representing online auctions"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
