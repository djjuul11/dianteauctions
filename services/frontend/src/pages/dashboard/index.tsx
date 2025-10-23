import { useRouter } from 'next/router';
import Head from 'next/head';

const Dashboard = () => {
  const router = useRouter();

  // Make sure we're in the browser
  if (typeof window !== 'undefined') {
    router.push('/dashboard/listings');
  }

  return (
    <>
      <Head>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <h1>Redirecting..</h1>
    </>
  );
};

export default Dashboard;
