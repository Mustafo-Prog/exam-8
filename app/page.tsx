import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="header-hero">
        <div className="max-w-7xl w-full px-10 mx-auto py-20">
          <div className="header-content flex justify-between items-center">
            <div className="header-hero-left flex flex-col gap-10">
              <div className="header-left-top flex flex-col gap-5">
                <h1 className="text-[60px] font-bold leading-[1.08] tracking-[-2px] text-[#1B2420] max-w-[450px]">
                  See where your money goes.
                </h1>

                <p className="text-[18px] font-normal leading-7 text-[#68766F] max-w-[460px]">
                  Track every expense and identify the biggest ones. Make
                  monthly planning easier.
                </p>
              </div>
              <div className="header-left-bottom flex gap-5">
                <Link
                  href="/expenses"
                  className="bg-[#204D3E] text-white rounded-xl px-5 py-3 font-semibold cursor-pointer hover:bg-[#183D31] transition-colors"
                >
                  See expences
                </Link>
                <Link
                  href="/expenses/add"
                  className="border border-[#D5DBD6] text-[#1B2420] rounded-xl px-5 py-3 font-semibold cursor-pointer hover:bg-[#E0E5E0] transition-colors"
                >
                  Add expense
                </Link>
              </div>
            </div>
            <div className="header-hero-right">
              <div className="box bg-[#19332E] rounded-[24px] py-20 px-12 w-full max-w-[416px] flex flex-col gap-1">
                <div className="box-top">
                  <p className="text-[16px] text-[#91B0A6]">
                    current status
                  </p>
                  <h1 className="text-[38px] font-bold text-[#EDF0ED] mt-1">5 882 000 so'm</h1>
                </div>
                <div className="box-micro">
                  <span className="text-[16px] text-[#91B0A6]">45 expenses</span>
                </div>
                <div className="box-foot flex gap-3">
                  <p className="text-white">Education</p>
                  <p className="text-white">Food</p>
                  <p className="text-white">Health</p>
                  <p className="text-white">Transport</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="">
        <div className="max-w-7xl w-full px-10 mx-auto">
            <div className="cards flex justify-between gap-4 items-center border-t border-gray-300 py-10">
                <div className="card">
                  <h1 className="text-lg font-semibold text-[#1B2420] mb-2">Search fast</h1>
                  <p className="text-[15px] leading-6 text-[#68766F]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora reprehenderit sapiente doloremque aliquid quam, consectetur nihil! Aliquid ab dolor consequatur?</p>
                </div>
                <div className="card">
                  <h1 className="text-lg font-semibold text-[#1B2420] mb-2">Sort precisely</h1>
                  <p className="text-[15px] leading-6 text-[#68766F]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora reprehenderit sapiente doloremque aliquid quam, consectetur nihil! Aliquid ab dolor consequatur?</p>
                </div>
                <div className="card">
                  <h1 className="text-lg font-semibold text-[#1B2420] mb-2">Get organized</h1>
                  <p className="text-[15px] leading-6 text-[#68766F]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora reprehenderit sapiente doloremque aliquid quam, consectetur nihil! Aliquid ab dolor consequatur?</p>
                </div>
            </div>
        </div>
    </section>
    </main>
  );
}
