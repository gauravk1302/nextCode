import { Sora, Inter } from "next/font/google";
import {
  deleteProjectById,
  duplicateProjectById,
  editProjectById,
  getAllPlaygroundForUser,
} from "@/modules/dashboard/actions";
import AddNewButton from "@/modules/dashboard/components/add-new";
import AddRepo from "@/modules/dashboard/components/add-repo";
import EmptyState from "@/modules/dashboard/components/empty-state";
import ProjectTable from "@/modules/dashboard/components/project-table";
import React from "react";

// same fonts used across Header/Footer/DashboardSidebar/AddRepo — kept consistent here too
const sora = Sora({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });

const Page = async () => {
  const playgrounds = await getAllPlaygroundForUser();
  // console.log("Playgrounds:", playgrounds);
  return (
    <div
      className={`${sora.variable} ${inter.variable} ${inter.className} flex flex-col justify-start items-center min-h-screen mx-auto max-w-7xl px-4 py-10`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <AddNewButton />
        <AddRepo />
      </div>

      <div className="mt-10 flex flex-col justify-center items-center w-full">
        {playgrounds && playgrounds.length === 0 ? (
          <EmptyState />
        ) : (
          <ProjectTable
            projects={(playgrounds as any) || []}
            onDeleteProject={deleteProjectById}
            onUpdateProject={editProjectById}
            onDuplicateProject={duplicateProjectById as any}
          />
        )}
      </div>
    </div>
  );
};

export default Page;