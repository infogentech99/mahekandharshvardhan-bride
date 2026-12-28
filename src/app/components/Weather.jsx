"use client";

const requestNames = ["Awaiting your presence,"];

const requestNames2 = ["Khemka Family."];

export default function Weather() {
  return (
    <section
      id="weather"
      className="w-full flex flex-col items-center -mt-3"
    >
      {/* RSVP Card */}
      <div
        className="
  w-full max-w-none
  rounded-2xl
  
  px-5 
  text-center  
  mb-8
"
      >
        

        <div className="mt-4 space-y-2">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-xl sm:text-2xl text-[#89210C] font-serif font-bold"
            >
              {name}
            </p>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {requestNames2.map((name) => (
            <p
              key={name}
              className="text-xl sm:text-lg md:text-xl text-[#89210C] cormorant-garamond"
            >
              {name}
            </p>
          ))}

        
        </div>
      </div>
       <img
            src="/assets/rajdhani_logo.png"
            className="w-1/2 object-fill"
            alt=""
          />
    </section>
  );
}
