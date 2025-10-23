import SEO from '../components/SEO';
import ErrorMessage from '../components/ErrorMessage';

const PageNotFound = () => {
  return (
    <>
      <SEO title="404 Not Found" description="The page you requested could not be found." noindex path="/404" />
      <ErrorMessage error="Error 404" message="We couldn't find that page." />
    </>
  );
};

export default PageNotFound;
