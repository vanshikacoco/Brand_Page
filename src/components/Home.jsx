import NavBar from "./NavBar";
import hero_image from "../assets/hero_image.png";
import { IoLogoAmazon } from "react-icons/io5";
import { SiFlipkart } from "react-icons/si";
const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen  ">
      <NavBar />
      <div>
      <div className="flex gap-5  m-4 " >


        <div className="w-[550px] flex flex-col  gap-8  justify-center items-center  mx-16  ">
          <div className=" w-[496px] flex   mx-5">
            <h1 className=" text-7xl  font-extrabold ">
              YOUR FEET DESERVE THE BEST
            </h1>
          </div>
          <div className="w-[496px] flex  ">
            <p className="text-md font-normal">
              YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
              SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH
              OUR SHOES.
            </p>
          </div>
        </div>
       <div className="w-1/2 flex justify-center items-center">
  <div className="w-[400px] h-[450px] bg-white rounded-xl shadow-lg flex justify-center items-center">
    <img
      src={hero_image}
      alt="shoe"
      className="w-[300px]"
    />
  </div>
</div>


      </div>
      </div>
      <div className="flex gap-8 mx-32 ">
        <button className="w-32 border-2 rounded-md hover:bg-orange-500 p-3 hover:text-white hover:shadow-lg">Shop Now</button>
        <button className="w-32 border-2 rounded-md hover:bg-orange-500 p-3 hover:text-white hover:shadow-lg" >Category</button>
      </div>
      <p className="mx-32 my-5">Also Available on</p>
      <div className="flex gap-8 mx-32">
        <IoLogoAmazon  size={40}/>
        <SiFlipkart  className="text-3xl"/>
      </div>
    </div>
  );
};
export default Home;
