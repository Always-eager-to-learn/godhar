import { create } from 'zustand';

type User = {
  email: string | null;
  name: string | null;
  id: string | null;
  authenticationStatus: boolean;
};

type UserInfo = {
  user: User;
  setAuthentication: (info: User) => void;
};

const useAuthStore = create<UserInfo>(set => ({
  user: {
    authenticationStatus: false,
    name: null,
    id: null,
    email: null,
  },

  setAuthentication: (info: User) =>
    set({
      user: {
        authenticationStatus: info.authenticationStatus,
        name: info.name,
        id: info.id,
        email: info.email,
      },
    }),
}));

export default useAuthStore;
