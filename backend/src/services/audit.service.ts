export const logAction = async (userId: string, action: string, details: any) => {
  console.log("Audit: ${userId} performed ${action}");
};
