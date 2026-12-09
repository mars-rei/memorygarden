import {Link} from 'react-router-dom';
import arrowRight from '../assets/icons/arrow-right.svg';

const Home = () => {
  return (
    <>
        <div className="scrollbar-hide md:overflow-hidden">
            <div className="flex flex-col min-h-screen flex-1 md:overflow-hidden">

                {/* <div id="fading-logo" className="flex flex-col justify-center items-center w-full h-screen space-y-0">
                    <img src="/logo circle.svg" className='w-100'></img>
                    <h1 className="font-itim text-6xl">memory garden</h1>
                </div> */}
                
                {/* <div id="fading-onboarding" className="flex flex-col justify-center items-left w-full h-screen ml-64 space-y-8">
                    <img src="/logo.svg" className='w-64'></img>
                    <h1 className="font-sfpro text-3xl text-light-green">Welcome to</h1>
                    <h1 className="font-itim text-5xl">memory garden.</h1>
                    <h1 className="font-sfpro text-3xl mt-10 text-light-green">Let’s set up your garden!</h1>
                </div> */}

                <div id="onboarding-who" className="flex flex-col items-center justify-between w-full h-fit mt-48">
                    <div className="space-y-4">
                        <div className="w-128 space-y-2">
                            <p className="text-xl">Step 1 out of 4</p>
                            <hr className="border-2 w-full rounded-full border-black"></hr>
                        </div>

                        <div className="flex flex-col justify-left w-120">
                            <h1 className="text-3xl">Who are you setting this up for?</h1>
                        </div>

                        <div className="flex flex-col justify-left w-120 border-2 p-4 rounded-md">
                            <p className="text-xl">I am setting this up for myself.</p>
                        </div>

                        <div className="flex flex-col justify-left w-120 border-2 p-4 rounded-md">
                            <p className="text-xl">I am setting this up with a family member or carer.</p>
                        </div>

                        <div className="flex flex-col justify-left w-120 border-2 p-4 rounded-md">
                            <p className="text-xl">I am a family member, carer, or professional.</p>
                        </div>
                    </div>
                    <button className="flex mx-auto w-64 pt-2 justify-center items-center gap-x-2 rounded-full">
                        <span>Next </span>
                        <img src={arrowRight}></img>
                    </button>
                </div>
            </div>
        </div>
    </>
  );
};

export default Home;