import BgImage from "./assets/Background.png";
import logo from "./assets/logo.png";
import Form from "./components/Form";

const App = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${BgImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="bg-white rounded-2xl sm:rounded-[30px] md:rounded-[50px] flex flex-col md:flex-row w-full max-w-6xl overflow-hidden">
        {/* Left side */}
        <div className="bg-[#084a3d] p-8 sm:p-10 md:p-12 md:w-[39%] flex flex-col md:text-left justify-between">
          <img
            src={logo}
            alt=""
            className="w-32  sm:w-40 md:mx-0 mx-auto -mt-5"
          />

          {/* mb-[390px] */}
          <p className="font-gilroy text-[#f9e2ba] text-2xl sm:text-3xl md:text-4xl mt-6 md:mt-auto font-medium">
            Say hello to global food and beverage producers and suppliers, all
            in one place
          </p>
        </div>

        {/* Right side */}
        <div className="p-8 sm:p-10 md:p-12 md:w-[61%] flex flex-col w-full">
          <div className="flex-1 flex flex-col">
            <h2 className="font-gilroy text-2xl sm:text-3xl md:text-4xl font-medium mb-10 md:mb-20 text-[#232323]">
              <p>Let's get started</p>
              <p>with a few simple steps</p>
            </h2>

            <div className="max-w-md w-full mx-auto md:mx-0">
              <Form />
            </div>
          </div>

          <div className="font-mulish mt-10 md:mt-32 text-xs sm:text-sm text-[#bdbdbd] text-center md:text-left font-semibold">
            <p>
              By signing up, you agree to our <u>Terms of Service</u>.
            </p>
            <p>
              Already have an account?
              <span className="text-[#19b07e] cursor-pointer ml-1">
                <u>Log in</u>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
