import {Link} from 'react-router-dom';

import seed from '../assets/icons/seed.svg';
import plant from '../assets/icons/plant.svg';
import flower from '../assets/icons/flower.svg';

const Onboarding = () => {
  return (
    <>
        <div className="h-dvh w-full overflow-hidden scrollbar-hide">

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

            <div id="onboarding-who" className="flex flex-col items-center h-dvh w-full justify-between overflow-hidden py-48 px-4">
                <div className="space-y-4 flex flex-col items-center">
                    <div className="w-md space-y-2">
                        <p className="text-xl text-black">Step 1 out of 2</p>
                        <div className="relative w-full">
                            <hr className="border-2 w-full rounded-full border-[#DEDBD2]" />
                            <hr className="border-2 w-1/2 rounded-full border-[#C38B2C] absolute top-0 left-0" />
                        </div>
                    </div>

                    <div className="flex flex-col justify-left w-sm">
                        <h1 className="text-3xl font-medium">How are you getting started?</h1>
                    </div>

                    <button className="option flex items-center justify-left w-sm border-3 p-4 rounded-2xl gap-x-4">
                        <img src={seed} />
                        <p className="text-lg text-black">On my own</p>
                    </button>

                    <button className="option flex items-center justify-left w-sm border-3 p-4 rounded-2xl gap-x-4">
                        <img src={plant} />
                        <p className="text-lg text-black">For me, with someone helping</p>
                    </button>

                    <button className="option flex items-center justify-left w-sm border-3 p-4 rounded-2xl gap-x-4">
                        <img src={flower} />
                        <p className="text-lg text-black">Supporting someone's garden</p>
                    </button>
                </div>

                <button className="flex mx-auto w-sm p-2 justify-center items-center gap-x-2 rounded-full">
                    <span class="text-lg">Next</span>
                </button>
            </div>
        </div>
    </>
  );
};

export default Onboarding;