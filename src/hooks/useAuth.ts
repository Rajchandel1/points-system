import {useSelector} from 'react-redux';
import {RootState} from '@/store';

export const useAuth = () => {
  const {user, isLoading, isAuthenticated, error} = useSelector(
    (state: RootState) => state.auth,
  );

  return {
    user,
    isLoading,
    isAuthenticated,
    error,
  };
};
