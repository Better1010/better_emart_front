import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';

const withAuth = (WrappedComponent) => {
  const Wrapper = (props) => {
    const router = useRouter();
    const { user, isLoaded } = useUser();

    useEffect(() => {
      if (isLoaded && !user) {
        router.replace('/pages/Authentication');
      }
    }, [isLoaded, user, router]);

    if (!isLoaded) {
      return <span className="loading loading-dots loading-lg"></span>;
    }

    if (!user) {
      return null; // Will redirect
    }

    return <WrappedComponent {...props} />;
  };

  Wrapper.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return Wrapper;
};

export default withAuth;
