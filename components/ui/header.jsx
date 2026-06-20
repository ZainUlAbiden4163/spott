import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 backdrop-blur-1xl bg-background/80 ">
        <div className=" max-w-7xl  mx-auto  px-6 py-10 flex justify-between ">
          {/* logo */}
          <Link href={"/"} className="flex items-center">
            <Image
              src={"/spott.png"}
              alt="spott logo"
              width={500}
              height={500}
              className="w-full h-11"
              priority
            />
          </Link>

          {/* Search and Location Desktop Only  */}

          {/* Right actions  */}
        </div>
        {/* Search and Location Mobile Only  */}
      </nav>

      {/* Models  */}
    </>
  );
}
