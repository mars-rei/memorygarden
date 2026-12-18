import {Link} from 'react-router-dom';

import seed from '../assets/icons/seed.svg';
import plant from '../assets/icons/plant.svg';
import flower from '../assets/icons/flower.svg';

import english from '../assets/icons/united-kingdom-flag.svg';
import spanish from '../assets/icons/spain-flag.svg';
import french from '../assets/icons/france-flag.svg';
import german from '../assets/icons/germany-flag.svg';
import italian from '../assets/icons/italy-flag.svg';

import left from '../assets/icons/chevron-left.svg';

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

            {/* <div id="onboarding-who" className="flex flex-col items-center h-dvh w-full justify-between overflow-hidden py-24 px-4">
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
            </div> */}

            {/* <div id="onboarding-language" className="flex flex-col items-center h-dvh w-full justify-between overflow-hidden py-24 px-4">
                <div className="space-y-4 flex flex-col items-center">
                    <div className="flex w-full items-center cursor-pointer">
                        <img className="w-6 h-6" src={left} />
                        <p className="text-2xl text-[#C38B2C]">Back</p>
                    </div>

                    <div className="w-md space-y-2">
                        <p className="text-xl text-black">Step 2 out of 2</p>
                        <div className="relative w-full">
                            <hr className="border-2 w-full rounded-full border-[#DEDBD2]" />
                            <hr className="border-2 w-full rounded-full border-[#C38B2C] absolute top-0 left-0" />
                        </div>
                    </div>

                    <div className="flex flex-col justify-left w-sm">
                        <h1 className="text-3xl font-medium">Select your preferred language</h1>
                    </div>

                    <button className="option flex items-center justify-start text-left w-sm border-3 py-2 px-4 rounded-2xl gap-x-4">
                        <img src={english} />
                        <div className="flex flex-col items-start">
                            <p className="text-lg font-medium text-black">English</p>
                            <p className="text-md text-black">English</p>
                        </div>
                    </button>

                    <button className="option flex items-center justify-start text-left w-sm border-3 py-2 px-4 rounded-2xl gap-x-4">
                        <img src={spanish} />
                        <div className="flex flex-col items-start">
                            <p className="text-lg font-medium text-black">Spanish</p>
                            <p className="text-md text-black">Español</p>
                        </div>
                    </button>

                    <button className="option flex items-center justify-start text-left w-sm border-3 py-2 px-4 rounded-2xl gap-x-4">
                        <img src={french} />
                        <div className="flex flex-col items-start">
                            <p className="text-lg font-medium text-black">French</p>
                            <p className="text-md text-black">Français</p>
                        </div>
                    </button>

                    <button className="option flex items-center justify-start text-left w-sm border-3 py-2 px-4 rounded-2xl gap-x-4">
                        <img src={german} />
                        <div className="flex flex-col items-start">
                            <p className="text-lg font-medium text-black">German</p>
                            <p className="text-md text-black">Deutsch</p>
                        </div>
                    </button>

                    <button className="option flex items-center justify-start text-left w-sm border-3 py-2 px-4 rounded-2xl gap-x-4">
                        <img src={italian} />
                        <div className="flex flex-col items-start">
                            <p className="text-lg font-medium text-black">Italian</p>
                            <p className="text-md text-black">Italiano</p>
                        </div>
                    </button>
                </div>

                <button className="flex mx-auto w-sm p-2 justify-center items-center gap-x-2 rounded-full">
                    <span class="text-lg">Next</span>
                </button>
            </div> */}

            <div id="onboarding-code" className="flex flex-col items-center h-dvh w-full justify-between overflow-hidden py-24 px-4">
                <div className="space-y-4 flex flex-col items-center">
                    <div className="flex w-full items-center cursor-pointer">
                        <img className="w-6 h-6" src={left} />
                        <p className="text-2xl text-[#C38B2C]">Back</p>
                    </div>

                    <div className="w-md space-y-2">
                        <p className="text-xl text-black">Step 3 out of 3</p>
                        <div className="relative w-full">
                            <hr className="border-2 w-full rounded-full border-[#DEDBD2]" />
                            <hr className="border-2 w-full rounded-full border-[#C38B2C] absolute top-0 left-0" />
                        </div>
                    </div>

                    <div className="flex flex-col justify-left w-sm space-y-2">
                        <h1 className="text-3xl font-medium">Enter your 4-digit code</h1>
                        <p className="text-black">Ask the person you’re caring for for their garden code</p>
                    </div>

                    <div className="flex justify-between gap-4 w-sm">
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            placeholder=" "
                            className="w-20 h-24 text-center text-3xl rounded-xl border-light-green border-3 focus:outline-none not-placeholder-shown:border-[#C38B2C] not-placeholder-shown:bg-[#FFE9C4]"
                        />
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            placeholder=" "
                            className="w-20 h-24 text-center text-3xl rounded-xl border-light-green border-3 focus:outline-none not-placeholder-shown:border-[#C38B2C] not-placeholder-shown:bg-[#FFE9C4]"
                        />
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            placeholder=" "
                            className="w-20 h-24 text-center text-3xl rounded-xl border-light-green border-3 focus:outline-none not-placeholder-shown:border-[#C38B2C] not-placeholder-shown:bg-[#FFE9C4]"
                        />
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            placeholder=" "
                            className="w-20 h-24 text-center text-3xl rounded-xl border-light-green border-3 focus:outline-none not-placeholder-shown:border-[#C38B2C] not-placeholder-shown:bg-[#FFE9C4]"
                        />
                        </div>
                    </div>

                <button className="flex mx-auto w-sm p-2 justify-center items-center gap-x-2 rounded-full">
                    <span class="text-lg">Link</span>
                </button>
            </div>
        </div>
    </>
  );
};

export default Onboarding;