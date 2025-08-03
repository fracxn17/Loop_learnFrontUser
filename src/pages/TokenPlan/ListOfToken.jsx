import React, { useRef, useEffect, useState, Suspense } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { TbCheck } from "react-icons/tb";
import {
  EconomicIcon,
  PremiumIcon,
  staterIcon,
} from "../../assets/images/images";
import { BiMessageSquareEdit } from "react-icons/bi";
import { IoMdClose } from "react-icons/io";
import { useDispatch } from "react-redux";
import { planList, planStatus, tokenList } from "../../Reducer/PlanSlice";
import { useSelector } from "react-redux";
const ListOfToken = () => {
  const dispatch = useDispatch();
  const nevigate = useNavigate();
  const { listOfToken } = useSelector((state) => state?.plan);
  console.log("planListData", listOfToken);

  useEffect(() => {
    dispatch(tokenList());
  }, []);
  //   const handleStatusChange = (id) => {
  //     dispatch(planStatus({ id: id })).then((res) => {
  //       console.log("Res:", res);
  //       if (res?.payload?.status_code === 200) {
  //         dispatch(planList());
  //       }
  //     });
  //   };
  const handleCreatePlan = () => {
    nevigate("/create-plan");
  };
  const handleEdit = (id) => {
    nevigate(`/edit-token-details/${id}`);
  };
  return (
    <div>
      {/* Choose your plan section start here */}
      <div className="choose_your_plan_section pb-16">
        <div className="container max-w-6xl mx-auto py-0 lg:py-4 px-0">
          <div
            className="text-center"
            data-aos="fade-up"
            data-aos-duration="1500"
          >
            <div className="lg:flex items-center justify-between w-full">
              <div className="lg:w-4/12">&nbsp;</div>
              <div className="lg:w-4/12">
                <h2 className="text-2xl lg:text-4xl font-semibold text-black lg:pb-2 pt-6">
                  Your Token Plans
                </h2>
                <p className="text-[#636363] text-base font-normal pb-4 lg:pb-10">
                  No contracts, no surprise fees.
                </p>
              </div>
              <div className="lg:w-4/12 mb-4">
                {/* <div className="flex justify-center lg:justify-end">
                  <button
                    type="button"
                    onClick={() => handleCreatePlan()}
                    className="bg-[#ff78cc] hover:bg-black px-6 py-2 text-white text-base font-semibold flex justify-center items-center rounded-md"
                  >
                    Add Plans
                  </button>
                </div> */}
              </div>
            </div>
          </div>
          <div
            className="plan_tab_area"
            data-aos="zoom-in"
            data-aos-duration="1500"
          >
            <div>
              <div>
                <div className="plan_list_area">
                  <div className="flex-none md:flex justify-center gap-4">
                    {listOfToken?.data?.length > 0 &&
                      listOfToken?.data?.map((list) => {
                        return (
                          <div
                            key={list?.id}
                            className="w-full md:w-5/12 lg:w-4/12 mx-0 md:mx-2 mb-4 lg:mb-0"
                          >
                            <div
                              className={`${
                                list?.id === 2
                                  ? "bg-[#ff78cc] text-white"
                                  : "bg-white text-black"
                              } py-10 px-10 rounded-2xl shadow-xl mt-0`}
                            >
                              <div className="flex justify-end relative top-[-10px] right-[-10px]">
                                <button
                                  onClick={() => {
                                    handleEdit(list?.id);
                                  }}
                                  className={`text-xl ${
                                    list?.id === 2
                                      ? "text-white hover:text-gray-300"
                                      : "text-[#ff78cc] hover:text-black"
                                  }`}
                                >
                                  <BiMessageSquareEdit />
                                </button>
                              </div>
                              <div className="text-center mb-6">
                                <img
                                  src={
                                    list?.id === 2 ? EconomicIcon : staterIcon
                                  }
                                  alt="staterIcon"
                                  className="inline-block"
                                />
                              </div>
                              <h2 className="text-center text-2xl lg:text-[22px] font-semibold pb-8 block">
                                {list?.plan_name}
                              </h2>
                              <h3 className="text-center text-lg font-medium pb-0 block">
                                <span className="text-center text-[30px] font-semibold pb-6 block">
                                  {list?.price} tokens
                                  <span
                                    className={`text-center text-sm font-normal ${
                                      list?.id === 2
                                        ? "text-gray-200"
                                        : "text-[#ADADAD]"
                                    }`}
                                  ></span>
                                </span>
                              </h3>
                              {list?.image_action !== 0 ? (
                                <>
                                  {/* <p
                                    className={`text-[15px] font-normal text-center pb-6 px-8 ${
                                      list?.id === 2
                                        ? "text-gray-200"
                                        : "text-[#828282]"
                                    }`}
                                  >
                                    Image Action {list?.image_action}
                                  </p> */}
                                  <p
                                    className={`text-[15px] font-normal text-center pb-6 px-8 ${
                                      list?.id === 2
                                        ? "text-gray-200"
                                        : "text-[#828282]"
                                    }`}
                                  >
                                    Image Count {list?.image_count}
                                  </p>
                                </>
                              ) : (
                                <></>
                              )}

                              <div className="rounded-2xl p-0">
                                <div className="text-center pt-4 pb-0">
                                  {/* <button
                                    type="button"
                                    onClick={() => handleStatusChange(list?.id)}
                                    className={`border-2 inline rounded-lg text-sm lg:text-base font-medium px-6 lg:px-10 py-3 lg:py-2 
        ${
          list?.is_active === 1
            ? "bg-white hover:bg-[#ff78cc] border-[#ff78cc] text-[#ff78cc] hover:text-white"
            : "bg-gray-300 hover:bg-gray-500 border-gray-500 text-gray-700 hover:text-white"
        }`}
                                  >
                                    {list?.is_active === 1
                                      ? "Active"
                                      : "Deactive"}
                                  </button> */}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Choose your plan section ends here */}
    </div>
  );
};

export default ListOfToken;
