export const getHasuraJwtToken = async () => {
  const res = await fetch("/api/hasura-token");
  const token = await res.json();
  return token;
};
