import { useQuery } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../../components/Loader/Loader";
function Profile() {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: userInfo = {}, isPending } = useQuery({
    queryKey: ["user-information", user.email],
    enabled: !!user.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user?email=${user.email}`);
      return res.data;
    },
  });
  const { name, email, image, role } = userInfo;

  if (isPending) return <Loader />;
  return (
    <div className="mt-12 px-2 max-w-[900px] mx-auto">
      <h2 className="text-2xl md:text-4xl font-bold mb-16 text-center">
        Your Personal Information
        <span className=" block mt-3 mx-auto w-28 h-1 bg-primaryColor"></span>
      </h2>
      <section className="flex flex-col md:flex-row gap-10">
        {/* information */}
        <div className="max-w-[370px] w-full mx-auto shadow-md rounded-xl">
          <div className="relative min-h-32 bg-primaryColor rounded-t-box">
            <img
              className="absolute object-cover -bottom-8 left-1/2 -translate-x-1/2 rounded-full w-20 h-20 border-4 border-primaryColor"
              src={image}
              alt={name}
            />
          </div>
          <div className="w-full mt-16 p-5 space-y-3">
            <h3 className="text-lg font-semibold border-b border-dashed border-gray-300 py-3">
              Name: <br />
              <span className="text-base font-medium">{name}</span>
            </h3>
            <p className="text-lg font-semibold border-b border-dashed border-gray-300 py-3">
              E-Mail: <br />
              <span className="text-base font-medium">{email}</span>
            </p>
            {role !== "user" && (
              <p className="text-lg font-semibold border-b border-dashed border-gray-300 py-3">
                Role: <br />
                <span className="text-base font-medium">{role}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
