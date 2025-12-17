import { auth } from "@/auth";
import { notFound } from "next/navigation";
import Image from "next/image";
import UserStartups from "@/components/UserStartups";
import { Suspense } from "react";
import { StartupCardSkeleton } from "@/components/StartupCard";
import { dummyStartups } from "@/lib/dummy-data";

export const experimental_ppr = true;

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {  const id = (await params).id;
  const session = await auth();

  // Find the user from the dummy data
  const userStartup = dummyStartups.find(startup => startup.author.id === id);
  if (!userStartup) return notFound();

  const user = userStartup.author;

  return (
    <>
      <section className="profile_container">
        <div className="profile_card">
          <div className="profile_title">
            <h3 className="text-24-black uppercase text-center line-clamp-1">
              {user.name}
            </h3>
          </div>

          <Image
            src={user.image}
            alt={user.name}
            width={220}
            height={220}
            className="profile_image"
          />

          <p className="text-30-extrabold mt-7 text-center">
            @{user.name}
          </p>
          <p className="mt-1 text-center text-14-normal">
            {/* For now, we'll just show a generic bio */}
            Startup founder and entrepreneur
          </p>
        </div>

        <div className="flex-1 flex flex-col gap-5 lg:-mt-5">
          <p className="text-30-bold">
            {session?.id === id ? "Your" : "All"} Startups
          </p>
          <ul className="card_grid-sm">
            <Suspense fallback={<StartupCardSkeleton />}>
              <UserStartups id={id} />
            </Suspense>
          </ul>
        </div>
      </section>
    </>
  );
};

export default Page;
