import ErrorMessage from '../components/ErrorMessage';
import Head from 'next/head';

const PageNotFound = () => {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <ErrorMessage error="Error 404" message="We couldnt find that page" />
    </>
  );
};

export default PageNotFound;
