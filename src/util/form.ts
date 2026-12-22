export default (body: FormData) => {
  const text = (key: string) => {
    const value = body.get(key);
    return typeof value === "string" ? value : null;
  };

  return {
    text,
    number: (key: string) => Number(text(key)),
  };
};
