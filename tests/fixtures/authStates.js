export const initialState = {
  status: "checking",
  user: null,
  errorMessage: null,
};

export const authenticatedState = {
  status: "authenticated",
  user: {
    uid: "6af721f3d8f58c5d963ebc5d",
    name: "Test User",
    email: "test@google.com",
  },
  errorMessage: null,
};

export const notAuthenticatedState = {
  status: "not-authenticated",
  user: null,
  errorMessage: null,
};
