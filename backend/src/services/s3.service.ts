export const uploadToS3 = async (file: Buffer, filename: string) => {
  return "s3://ai-command-center-bucket/${filename}";
};
