export const draftEmail = async (context: string) => {
  return { subject: "Draft", body: "Draft body based on context: " + context };
};
