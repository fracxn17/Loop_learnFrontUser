import { Label, TextInput } from "flowbite-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { tokenList, updateTokenPlans } from "../../Reducer/PlanSlice";
import { useDispatch } from "react-redux";

const EditTokenDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const planid = queryParams.get("planid"); // Get the 'id' from query params

  console.log("Plan ID:", planid);
  const { planDetailsData, loading, listOfToken } = useSelector(
    (state) => state?.plan
  );

  const [uploadedImage, setUploadedImage] = useState(null);
  const id = useParams();
  console.log("Id", typeof id?.id);
  useEffect(() => {
    dispatch(tokenList());
  }, []);
  const filerteredData = listOfToken?.data?.filter(
    (item) => item?.id === parseInt(id?.id)
  );
  console.log("planListData", listOfToken?.data);

  console.log("filerteredData", filerteredData);

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    setValue("plan_name", filerteredData?.[0]?.plan_name);
    setValue("image_count", filerteredData?.[0]?.image_count);
    setValue("price", filerteredData?.[0]?.price);
    setValue("");
  }, [filerteredData, setValue]);
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedImage(file);
    }
  };

  const onSubmit = (data) => {
    console.log("Data", data);
    dispatch(updateTokenPlans({ ...data, id: id?.id })).then((res) => {
      console.log("Res", res);
      if (res?.payload?.status_code === 200) {
        toast.success(res?.payload?.messsage);
        navigate("/token-plan");
      }
    });
  };

  return (
    <div>
      <ToastContainer />
      <div className="wrapper_area my-0 mx-auto">
        <div className="h-full">
          <div className="flex gap-12">
            <div className="w-9/12 p-10 rounded-xl bg-white">
              <h3 className="text-black font-medium text-2xl mb-6">
                Edit Plan Details
              </h3>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex gap-40 edit_plan_details_area">
                  <div className="w-8/12">
                    <div className="mb-5">
                      <div className="mb-2 block">
                        <Label value="Plan Name" className="text-[#777777]" />
                      </div>
                      <TextInput
                        type="text"
                        sizing="md"
                        {...register("plan_name")}
                      />
                    </div>
                    {filerteredData?.[0]?.image_action !== 0 && (
                      <>
                        <div className="mb-5">
                          <div className="mb-2 block">
                            <Label
                              value="Image Count"
                              className="text-[#777777]"
                            />
                          </div>

                          <TextInput
                            readOnly
                            type="text"
                            sizing="md"
                            {...register("image_count")}
                          />
                        </div>
                      </>
                    )}

                    <div className="mb-5">
                      <div className="mb-2 block">
                        <Label
                          value="Number of Tokens"
                          className="text-[#777777]"
                        />
                      </div>
                      <TextInput
                        type="text"
                        sizing="md"
                        {...register("price")}
                      />
                    </div>

                    <div className="flex gap-3 mt-8">
                      <button
                        onClick={() => {
                          navigate("/token-plan");
                        }}
                        className="text-white text-sm font-medium bg-[#515151] hover:bg-[#AB54DB] rounded-lg px-4 py-2.5"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="text-white text-sm font-medium bg-[#AB54DB] hover:bg-[#515151] rounded-lg px-4 py-2.5"
                      >
                        {loading ? "Wait..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTokenDetails;
