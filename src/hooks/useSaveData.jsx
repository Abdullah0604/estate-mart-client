import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";

const useSaveDataToDB = (path) => {
  const axiosSecure = useAxiosSecure();
  return useMutation({
    mutationFn: async (dataToPost) => {
      const res = await axiosSecure.post(path, dataToPost);
      return res.data;
    },
  });
};

export default useSaveDataToDB;
