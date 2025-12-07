import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaCloudSun } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { RiGlobalFill } from "react-icons/ri";

const weatherSchema = z.object({
  country: z.string().min(2, "Country name must be at least 2 characters"),
});

const App = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(weatherSchema), mode: "onBlur" });
  const [loading, setLoading] = useState(false);
  const [uploadData, setUploadData] = useState([]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const getData = await fetch(`/weather?address=${data.country}`);
      const dataObj = await getData.json();
      setUploadData(dataObj.forecast);
    } catch (e) {
      setLoading(true);
      console.log(e);
    }
    setLoading(false);
    reset();
  };
  return (
    <div className="bg-[url(/background.png)] bg-cover bg-center w-full min-h-screen flex items-center justify-center">
      <div className="w-[400px] min-h-[250px] bg-black/30 rounded-xl flex flex-col items-center justify-start py-10 gap-5">
        <div className="flex items-center justify-center gap-2">
          <FaCloudSun size={40} className="text-white" />
          <h2 className="font-bold text-3xl text-white">Weather App</h2>
        </div>

        <form
          className="flex flex-col w-full items-center gap-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            type="text"
            {...register("country")}
            className="w-70 bg-white h-[40px] outline-0 rounded-lg px-2"
          />
          {errors.country && (
            <p className="text-sm text-red-500">{errors.country.message}</p>
          )}
          <button
            disabled={loading}
            className="bg-cyan-800 px-4 py-2 text-white rounded-lg text-md font-bold cursor-pointer hover:bg-cyan-800/30 transition disabled:cursor-not-allowed disabled:bg-cyan-800/40"
          >
            {loading ? "Loading..." : "Get Weather"}
          </button>
          {uploadData && uploadData.length != 0 ? (
            <div className="flex flex-col items-start justify-start w-full p-4 gap-3">
              <div className="flex items-center text-white gap-2 px-2 py-4 rounded-xl bg-black/10 w-full text-lg">
                <FaLocationDot size={25} className="text-cyan-800" />
                <h4 className="font-bold">location : {uploadData.location}</h4>
              </div>
              <div className="flex items-center text-white gap-2 px-2 py-4 rounded-xl bg-black/10 w-full text-lg">
                <RiGlobalFill size={25} className="text-cyan-800" />
                <h4 className="font-bold">
                  longtitude : {uploadData.longtitude}
                </h4>
              </div>
              <div className="flex items-center text-white gap-2 px-2 py-4 rounded-xl bg-black/10 w-full text-lg">
                <RiGlobalFill size={25} className="text-cyan-800" />
                <h4 className="font-bold">latitude : {uploadData.latitude}</h4>
              </div>
              <div className="flex items-center text-white gap-2 px-2 py-4 rounded-xl bg-black/10 w-full text-lg">
                <FaLocationDot size={25} className="text-cyan-800" />
                <h4 className="font-bold">Tempreture : {uploadData.temp} ْC</h4>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start justify-start w-full p-4 gap-3">
              <div className="flex items-center justify-center text-white gap-2 px-2 py-4 rounded-xl bg-black/10 w-full text-lg">
                <h4 className="font-bold">Oops ! There are an error occured</h4>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default App;
