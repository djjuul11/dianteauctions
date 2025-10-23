import styled from '@emotion/styled';
import SEO from '../../components/SEO';
import React from 'react';
import xw from 'xwind/macro';

import Breadcrumb from '../../components/Breadcrumb';
import Breadcrumbs from '../../components/Breadcrumbs';
import ListingCard from '../../components/ListingCard';

const StyledListings = styled.div(xw`
	py-3
	flex 
	flex-wrap 
	-mx-2 
	-mb-4
`);

const Listings = ({ listings, search }) => {
  return (
    <>
      <SEO
        title="Browse Listings"
        description={
          !search
            ? 'Explore all active auctions. Filter and discover items across categories.'
            : `Search results for "${search}" — discover active auctions matching your query.`
        }
        path="/listings"
      />
      <Breadcrumbs>
        <Breadcrumb link="/" name="Home" />
        <Breadcrumb link="/listings" name="Browse Listings" />
      </Breadcrumbs>
      <section className="pt-3 mb-3">
        <h3 className="text-3xl leading-tight font-semibold font-heading">
          {!search ? 'All Listings' : `Results for "${search}"`}
        </h3>
        <p className="mt-1 max-w-2xl text-l text-gray-600">
          {listings.length
            ? `Showing ${listings.length} ${listings.length === 1 ? 'result' : 'results'}`
            : 'No listings matched your search.'}
        </p>
      </section>
      <StyledListings>
        {listings.map((listing, idx) => (
          <ListingCard
            key={idx}
            name={listing.title}
            expiresAt={listing.expiresAt}
            price={listing.currentPrice}
            smallImage={listing.smallImage}
            slug={`/listings/${listing.slug}`}
          />
        ))}
      </StyledListings>
    </>
  );
};

Listings.getInitialProps = async ({ query }, client) => {
  const { data } = await client.get(
    `/api/listings?search=${query.search || ''}`
  );

  return { listings: data || [], search: query.search };
};

export default Listings;
