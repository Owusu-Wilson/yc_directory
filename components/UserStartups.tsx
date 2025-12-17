import React from "react";
import StartupCard from "@/components/StartupCard";
import { dummyStartups, Startup } from "@/lib/dummy-data";

const UserStartups = async ({ id }: { id: string }) => {
  // Filter startups by author id
  const startups = dummyStartups.filter(startup => startup.author.id === id);

  return (
    <>
      {startups.length > 0 ? (
        startups.map((startup: Startup) => (
          <StartupCard key={startup.id} post={startup} />
        ))
      ) : (
        <p className="no-result">No startups yet</p>
      )}
    </>
  );
};
export default UserStartups;
