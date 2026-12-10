import React from "react";
import { redirect } from "next/navigation";
import { Metadata } from "next";

import { getSelfByUsername } from "@/lib/auth-service";
import { Navbar } from "./(home)/_components/navbar";
import { Sidebar } from "./(home)/_components/sidebar";
import { Container } from "./(home)/_components/container";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function CreatorLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const self = await getSelfByUsername(username);

  if (!self) redirect("/");

  return (
    <>
      <Navbar />
      <div className="flex flex-col gap-2 lg:flex-row max-w-[1680px] lg:mt-4 mt-2 lg:mx-auto mx-2">
        <Sidebar />
        <Container>{children}</Container>
      </div>
    </>
  ); 
}