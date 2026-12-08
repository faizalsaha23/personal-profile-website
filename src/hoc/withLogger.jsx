import { useEffect } from 'react';
const withLogger = (WrappedComponent, name) => (props) => {
  useEffect(() => { console.log(`Viewed: ${name}`); }, []);
  return <WrappedComponent {...props} />;
};
export default withLogger;
