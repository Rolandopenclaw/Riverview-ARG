import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'You Are Offline',
  description: 'Offline page - check your internet connection',
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
